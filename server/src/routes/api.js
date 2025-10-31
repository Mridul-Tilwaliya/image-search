import { Router } from 'express';
import axios from 'axios';
import Search from '../models/Search.js';

const router = Router();

function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

router.get('/top-searches', async (req, res, next) => {
  try {
    const top = await Search.aggregate([
      { $group: { _id: '$term', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    res.json(top.map(t => ({ term: t._id, count: t.count })));
  } catch (e) {
    next(e);
  }
});

router.post('/search', requireAuth, async (req, res, next) => {
  try {
    const { term } = req.body || {};
    if (!term || typeof term !== 'string') return res.status(400).json({ error: 'term is required' });

    await Search.create({ userId: req.user._id, term, timestamp: new Date() });

    const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;
    if (!UNSPLASH_ACCESS_KEY) return res.status(500).json({ error: 'Unsplash not configured' });

    const q = encodeURIComponent(term);
    const page = 1;
    const perPage = 30;
    const url = `https://api.unsplash.com/search/photos?page=${page}&per_page=${perPage}&query=${q}&client_id=${UNSPLASH_ACCESS_KEY}`;
    const { data } = await axios.get(url);

    const images = (data.results || []).map(r => ({
      id: r.id,
      description: r.description || r.alt_description || '',
      thumb: r.urls?.thumb,
      small: r.urls?.small,
      full: r.urls?.full,
      author: r.user?.name || r.user?.username || 'Unknown'
    }));

    res.json({ term, total: data.total || images.length, images });
  } catch (e) {
    next(e);
  }
});

router.get('/history', requireAuth, async (req, res, next) => {
  try {
    const items = await Search.find({ userId: req.user._id }).sort({ timestamp: -1 }).limit(50);
    res.json(items.map(i => ({ term: i.term, timestamp: i.timestamp })));
  } catch (e) {
    next(e);
  }
});

export default router;


