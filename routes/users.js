const express = require('express');
const router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.json({ users: ['Alice', 'Bob', 'Charlie'] });
});

/* GET user by id. */
router.get('/:id', function(req, res, next) {
  res.json({ id: req.params.id, name: 'User ' + req.params.id });
});

/* POST create user. */
router.post('/', function(req, res, next) {
  res.status(201).json({ message: 'User created', data: req.body });
});

module.exports = router;
