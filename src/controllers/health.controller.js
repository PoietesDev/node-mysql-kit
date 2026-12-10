const db = require('../models');

const getHealth = async (req, res, next) => {
  try {
    await db.sequelize.authenticate();
    return res.status(200).json({
      success: true,
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    err.statusCode = 503;
    err.message = 'Database connection unavailable';
    next(err);
  }
};

module.exports = { getHealth };