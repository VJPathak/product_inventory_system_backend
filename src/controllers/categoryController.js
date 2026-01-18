const Category = require('../models/Category');
const ApiResponse = require('../utils/ApiResponse');

// @desc    Get all categories
// @route   GET /api/categories
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(ApiResponse.success('Categories retrieved successfully', categories));
  } catch (error) {
    next(error);
  }
};
