const express = require('express');
const router = express.Router();
const healthRoutes = require('./health.routes');
const itemRoutes = require('./item.routes');

router.use('/health', healthRoutes);
router.use('/items', itemRoutes);

module.exports = router;