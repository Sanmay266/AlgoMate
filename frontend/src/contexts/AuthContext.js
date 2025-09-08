import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, db } from '../lib/supabase';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  // Check if user is authenticated on app load
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        loadUserProfile(session.user);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session);
      
      if (session?.user) {
        await loadUserProfile(session.user);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadUserProfile = async (authUser) => {
    try {
      const profile = await db.getProfile(authUser.id);
      setUser({
        id: authUser.id,
        email: authUser.email,
        ...profile
      });
    } catch (error) {
      // If profile doesn't exist, create one
      if (error.code === 'PGRST116') {
        const newProfile = {
          id: authUser.id,
          email: authUser.email,
          name: authUser.user_metadata?.name || authUser.email.split('@')[0],
          avatar_url: authUser.user_metadata?.avatar_url || null,
          created_at: new Date().toISOString()
        };
        
        try {
          await db.updateProfile(authUser.id, newProfile);
          setUser(newProfile);
        } catch (createError) {
          console.error('Error creating profile:', createError);
          setUser({
            id: authUser.id,
            email: authUser.email,
            name: authUser.email.split('@')[0]
          });
        }
      } else {
        console.error('Error loading profile:', error);
        setUser({
          id: authUser.id,
          email: authUser.email,
          name: authUser.email.split('@')[0]
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      toast.success('Login successful!');
      return { success: true, user: data.user };
    } catch (error) {
      const message = error.message || 'Login failed';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, name) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name
          }
        }
      });

      if (error) throw error;

      if (data.user && !data.session) {
        toast.success('Registration successful! Please check your email to verify your account.');
      } else {
        toast.success('Registration successful!');
      }
      
      return { success: true, user: data.user };
    } catch (error) {
      const message = error.message || 'Registration failed';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setUser(null);
      setSession(null);
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Error logging out');
      console.error('Logout error:', error);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      if (!user) throw new Error('No user logged in');

      const updatedProfile = await db.updateProfile(user.id, profileData);
      setUser({ ...user, ...updatedProfile });
      toast.success('Profile updated successfully!');
      return { success: true };
    } catch (error) {
      const message = error.message || 'Profile update failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const resetPassword = async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      });
      
      if (error) throw error;
      
      toast.success('Password reset email sent!');
      return { success: true };
    } catch (error) {
      const message = error.message || 'Failed to send reset email';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const value = {
    user,
    session,
    login,
    register,
    logout,
    updateProfile,
    resetPassword,
    loading,
    isAuthenticated: !!session?.user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
