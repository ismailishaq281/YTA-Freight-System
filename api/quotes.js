import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const b = req.body || {};
    if (!b.name || !b.email || !b.origin || !b.destination || !b.cargo) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const row = {
      service: b.service || 'Sea Freight',
      incoterm: b.incoterm || null,
      origin: b.origin,
      destination: b.destination,
      cargo: b.cargo,
      weight_kg: b.weight ? Number(b.weight) : null,
      pieces: b.pieces ? Number(b.pieces) : null,
      ready_date: b.ready_date || null,
      name: b.name,
      company: b.company || null,
      email: b.email,
      phone: b.phone || null,
      notes: b.notes || null,
    };
    const { data, error } = await supabase.from('quotes').insert(row).select().single();
    if (error) throw error;
    return res.status(201).json(data);
  } catch (err) {
    console.error('quotes api', err);
    return res.status(500).json({ error: err.message });
  }
}
