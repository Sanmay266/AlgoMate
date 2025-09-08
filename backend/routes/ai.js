const express = require('express');
const router = express.Router();

// POST /api/ai/chat - Chat with AI assistant
router.post('/chat', async (req, res) => {
  try {
    const { message, context_type, problem_id, topic_id } = req.body;
    const user_id = req.user.id;

    // For now, return a placeholder response
    // This will be implemented with OpenAI API later
    const response = {
      message: "Hello! I'm AlgoMate Buddy, your AI assistant. I'm currently being set up and will be able to help you with DSA concepts, problem solving, and code analysis soon!",
      context_type: context_type || 'general'
    };

    res.json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process AI request'
    });
  }
});

// GET /api/ai/conversations - Get user conversations
router.get('/conversations', async (req, res) => {
  try {
    const user_id = req.user.id;

    const { data, error } = await req.app.locals.supabase
      .from('ai_conversations')
      .select('*')
      .eq('user_id', user_id)
      .eq('is_active', true)
      .order('updated_at', { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data: data || []
    });
  } catch (error) {
    console.error('Conversations fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch conversations'
    });
  }
});

module.exports = router;
