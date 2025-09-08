const express = require('express');
const router = express.Router();

// GET /api/problems - Get all problems
router.get('/', async (req, res) => {
  try {
    const { data, error } = await req.app.locals.supabase
      .from('problems')
      .select(`
        *,
        topics (
          id,
          title,
          slug
        )
      `)
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data: data || []
    });
  } catch (error) {
    console.error('Problems fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch problems'
    });
  }
});

// GET /api/problems/:id - Get single problem
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await req.app.locals.supabase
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
      .eq('id', req.params.id)
      .eq('is_published', true)
      .single();

    if (error) throw error;

    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Problem fetch error:', error);
    res.status(404).json({
      success: false,
      error: 'Problem not found'
    });
  }
});

module.exports = router;
