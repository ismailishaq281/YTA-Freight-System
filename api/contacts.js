import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const b = req.body || {};
    if (!b.email) return res.status(400).json({ error: 'Email required' });
    const row = {
      name: b.name || null,
      email: b.email,
      phone: b.phone || null,
      subject: b.subject || 'General',
      message: b.message || null,
    };
    const { data, error } = await supabase.from('contacts').insert(row).select().single();
    if (error) throw error;
    return res.status(201).json(data);
  } catch (err) {
    console.error('contacts api', err);
    return res.status(500).json({ error: err.message });
  }
}
