const ApiResponse = require('../utils/ApiResponse');

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json(
      ApiResponse.error(`${field} already exists`)
    );
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json(ApiResponse.error(messages.join(', ')));
  }

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json(ApiResponse.error('Invalid ID format'));
  }

  res.status(500).json(
    ApiResponse.error('Internal server error')
  );
};

module.exports = errorHandler;
