const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// POST http://localhost:3001/api/chat
router.post('/', chatController.handleChat);

module.exports = router;