const Product = require('../models/Product');
const ApiResponse = require('../utils/ApiResponse');

// @desc    Get all products with pagination and filters
// @route   GET /api/products
exports.getProducts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build query
    let query = {};

    // Search by name
    if (req.query.search) {
      query.name = { $regex: req.query.search, $options: 'i' };
    }

    // Filter by categories (if product belongs to ANY selected category)
    if (req.query.categories) {
      const categoryIds = req.query.categories.split(',');
      query.categories = { $in: categoryIds };
    }

    // Execute query with pagination
    const products = await Product.find(query)
      .populate('categories', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count for pagination
    const total = await Product.countDocuments(query);
    const totalPages = Math.ceil(total / limit);

    res.json(
      ApiResponse.success('Products retrieved successfully', {
        products,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: total,
          itemsPerPage: limit,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      })
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('categories', 'name');

    if (!product) {
      return res.status(404).json(ApiResponse.error('Product not found'));
    }

    res.json(ApiResponse.success('Product retrieved successfully', product));
  } catch (error) {
    next(error);
  }
};

// @desc    Create product
// @route   POST /api/products
exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, quantity, categories } = req.body;

    // Check for duplicate name
    const existingProduct = await Product.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } });
    if (existingProduct) {
      return res.status(400).json(ApiResponse.error('Product with this name already exists'));
    }

    const product = await Product.create({
      name,
      description,
      quantity,
      categories
    });

    const populatedProduct = await Product.findById(product._id).populate('categories', 'name');

    res.status(201).json(ApiResponse.success('Product created successfully', populatedProduct));
  } catch (error) {
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res, next) => {
  try {
    const { name, description, quantity, categories } = req.body;

    // Check for duplicate name (exclude current product)
    if (name) {
      const existingProduct = await Product.findOne({
        name: { $regex: new RegExp(`^${name}$`, 'i') },
        _id: { $ne: req.params.id }
      });
      if (existingProduct) {
        return res.status(400).json(ApiResponse.error('Product with this name already exists'));
      }
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, quantity, categories },
      { new: true, runValidators: true }
    ).populate('categories', 'name');

    if (!product) {
      return res.status(404).json(ApiResponse.error('Product not found'));
    }

    res.json(ApiResponse.success('Product updated successfully', product));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json(ApiResponse.error('Product not found'));
    }

    res.json(ApiResponse.success('Product deleted successfully'));
  } catch (error) {
    next(error);
  }
};
