const express = require('express');
const router = express.Router();

// GET /api/progress - Get user progress
router.get('/', async (req, res) => {
  try {
    const user_id = req.user.id;

    const { data, error } = await req.app.locals.supabase
      .from('user_progress')
      .select(`
        *,
        topics (
          id,
          title,
          slug
        )
      `)
      .eq('user_id', user_id);

    if (error) throw error;

    res.json({
      success: true,
      data: data || []
    });
  } catch (error) {
    console.error('Progress fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch progress'
    });
  }
});

// PUT /api/progress/:topicId - Update topic progress
router.put('/:topicId', async (req, res) => {
  try {
    const user_id = req.user.id;
    const topic_id = req.params.topicId;
    const { completed, progress_percentage, time_spent } = req.body;

    const { data, error } = await req.app.locals.supabase
      .from('user_progress')
      .upsert({
        user_id,
        topic_id,
        completed,
        progress_percentage,
        time_spent,
        last_accessed: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;

    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Progress update error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update progress'
    });
  }
});

module.exports = router;
