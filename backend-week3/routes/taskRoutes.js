const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  const filter = { user: req.user.id };
  if (req.query.status && req.query.status !== 'all') filter.status = req.query.status;
  res.json(await Task.find(filter).sort({ createdAt: -1 }));
});

router.post('/', auth, async (req, res) => {
  res.status(201).json(await Task.create({
    title: req.body.title,
    description: req.body.description,
    status: req.body.status || 'pending',
    user: req.user.id
  }));
});

router.put('/:id', auth, async (req, res) => res.json(await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true })));
router.delete('/:id', auth, async (req, res) => { await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id }); res.json({ message: 'Task deleted' }); });

module.exports = router;
