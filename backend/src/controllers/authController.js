import { supabaseAdmin } from '../config/supabaseClient.js';

export const getProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.headers['x-user-id'];
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized: User ID missing' });
    }

    const { data: profile, error } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return res.json({ profile });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.headers['x-user-id'];
    const { full_name, company_name, avatar_url } = req.body;

    const { data: updated, error } = await supabaseAdmin
      .from('profiles')
      .update({ full_name, company_name, avatar_url, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return res.json({ profile: updated });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
