import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Database helper functions
export const db = {
  // Users
  async getProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateProfile(userId, updates) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Topics
  async getTopics() {
    const { data, error } = await supabase
      .from('topics')
      .select('*')
      .order('order_index');
    
    if (error) throw error;
    return data;
  },

  async getTopic(topicId) {
    const { data, error } = await supabase
      .from('topics')
      .select('*')
      .eq('id', topicId)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Problems
  async getProblems(filters = {}) {
    let query = supabase
      .from('problems')
      .select(`
        *,
        topics (
          id,
          title,
          slug
        )
      `);

    if (filters.difficulty) {
      query = query.eq('difficulty', filters.difficulty);
    }
    
    if (filters.topicId) {
      query = query.eq('topic_id', filters.topicId);
    }

    const { data, error } = await query.order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getProblem(problemId) {
    const { data, error } = await supabase
      .from('problems')
      .select(`
        *,
        topics (
          id,
          title,
          slug
        ),
        test_cases (*)
      `)
      .eq('id', problemId)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Submissions
  async createSubmission(submission) {
    const { data, error } = await supabase
      .from('submissions')
      .insert(submission)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getSubmissions(userId, problemId = null) {
    let query = supabase
      .from('submissions')
      .select(`
        *,
        problems (
          id,
          title,
          difficulty
        )
      `)
      .eq('user_id', userId);

    if (problemId) {
      query = query.eq('problem_id', problemId);
    }

    const { data, error } = await query.order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Progress
  async getUserProgress(userId) {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data;
  },

  async updateProgress(userId, topicId, progress) {
    const { data, error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: userId,
        topic_id: topicId,
        ...progress
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};
