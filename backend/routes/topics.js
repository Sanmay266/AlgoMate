const express = require('express');
const router = express.Router();

// GET /api/topics - Get all topics
router.get('/', async (req, res) => {
  try {
    const { data, error } = await req.app.locals.supabase
      .from('topics')
      .select('*')
      .eq('is_published', true)
      .order('order_index');

    if (error) throw error;

    res.json({
      success: true,
      data: data || []
    });
  } catch (error) {
    console.error('Topics fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch topics'
    });
  }
});

// GET /api/topics/:id - Get single topic
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await req.app.locals.supabase
      .from('topics')
      .select('*')
      .eq('id', req.params.id)
      .eq('is_published', true)
      .single();

    if (error) throw error;

    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Topic fetch error:', error);
    res.status(404).json({
      success: false,
      error: 'Topic not found'
    });
  }
});

module.exports = router;
