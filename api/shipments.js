import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const tn = (req.query.tracking_no || '').toString().trim();
      if (!tn) {
        const { data, error } = await supabase.from('shipments').select('*').order('id', { ascending: true }).limit(20);
        if (error) throw error;
        return res.status(200).json(data);
      }
      const { data: s, error } = await supabase.from('shipments').select('*').ilike('tracking_no', tn).maybeSingle();
      if (error) throw error;
      if (!s) return res.status(404).json({ error: 'Not found' });
      const { data: events, error: e2 } = await supabase.from('shipment_events')
        .select('*').eq('shipment_id', s.id).order('event_at', { ascending: true });
      if (e2) throw e2;
      return res.status(200).json({ ...s, events });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('shipments api', err);
    return res.status(500).json({ error: err.message });
  }
}
