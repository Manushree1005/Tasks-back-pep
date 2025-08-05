const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Create a new task
router.post('/create', taskController.createTask);

// Get all tasks
router.get('/', taskController.getAllTasks);

// Update task status
router.patch('/:taskId/status', taskController.updateTaskStatus);

module.exports = router;
