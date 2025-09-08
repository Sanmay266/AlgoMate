const express = require('express');
const router = express.Router();

// POST /api/submissions - Create new submission
router.post('/', async (req, res) => {
  try {
    const { problem_id, language, code } = req.body;
    const user_id = req.user.id;

    const submission = {
      user_id,
      problem_id,
      language,
      code,
      status: 'pending'
    };

    const { data, error } = await req.app.locals.supabase
      .from('submissions')
      .insert(submission)
      .select()
      .single();

    if (error) throw error;

    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Submission creation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create submission'
    });
  }
});

// GET /api/submissions - Get user submissions
router.get('/', async (req, res) => {
  try {
    const user_id = req.user.id;

    const { data, error } = await req.app.locals.supabase
      .from('submissions')
      .select(`
        *,
        problems (
          id,
          title,
          difficulty
        )
      `)
      .eq('user_id', user_id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data: data || []
    });
  } catch (error) {
    console.error('Submissions fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch submissions'
    });
  }
});

module.exports = router;
