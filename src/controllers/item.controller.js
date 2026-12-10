const db = require('../models');

const { Item } = db;

const getAllItems = async (req, res, next) => {
  try {
    const items = await Item.findAll({
      order: [['id', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (err) {
    next(err);
  }
};

const getItemById = async (req, res, next) => {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: item
    });
  } catch (err) {
    next(err);
  }
};

const createItem = async (req, res, next) => {
  try {
    const { name, description, price, isActive } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Field "name" is required.'
      });
    }

    const numericPrice = Number(price ?? 0);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        success: false,
        message: 'Field "price" must be a valid number greater than or equal to 0.'
      });
    }

    const created = await Item.create({
      name: name.trim(),
      description: description ? String(description).trim() : null,
      price: numericPrice,
      isActive: isActive !== undefined ? Boolean(isActive) : true
    });

    return res.status(201).json({
      success: true,
      message: 'Item created successfully.',
      data: created
    });
  } catch (err) {
    next(err);
  }
};

const updateItem = async (req, res, next) => {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.'
      });
    }

    const { name, description, price, isActive } = req.body;

    if (price !== undefined) {
      const numericPrice = Number(price);
      if (Number.isNaN(numericPrice) || numericPrice < 0) {
        return res.status(400).json({
          success: false,
          message: 'Field "price" must be a valid number greater than or equal to 0.'
        });
      }
      item.price = numericPrice;
    }

    if (name !== undefined) {
      if (!String(name).trim()) {
        return res.status(400).json({
          success: false,
          message: 'Field "name" cannot be empty.'
        });
      }
      item.name = String(name).trim();
    }

    if (description !== undefined) {
      item.description = description === null ? null : String(description).trim();
    }

    if (isActive !== undefined) {
      item.isActive = Boolean(isActive);
    }

    await item.save();

    return res.status(200).json({
      success: true,
      message: 'Item updated successfully.',
      data: item
    });
  } catch (err) {
    next(err);
  }
};

const deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.'
      });
    }

    await item.destroy();

    return res.status(200).json({
      success: true,
      message: 'Item deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
};