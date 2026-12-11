
const express = require('express');
const mongoose = require('mongoose');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');

const {
  authenticate,
  isAdmin,
} = require('../middleware/auth');

const router = express.Router();

// Validate restaurant IDs
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      message: 'Invalid restaurant ID',
    });
  }

  next();
});

// GET all restaurants - Public
router.get('/', async (req, res) => {
  try {
    const restaurants = await Restaurant.find()
      .sort({ createdAt: -1 });

    res.json(restaurants);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch restaurants',
    });
  }
});

// POST restaurant - Admin only
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const {
      name,
      cuisine,
      rating,
      deliveryTime,
      price,
      image,
    } = req.body;

    const restaurant = await Restaurant.create({
      name,
      cuisine,
      rating,
      deliveryTime,
      price,
      image,
    });

    res.status(201).json(restaurant);

  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// GET restaurant menu - Public
router.get('/:id/menu', async (req, res) => {
  try {
    const menu = await MenuItem.find({
      restaurantId: req.params.id,
    });

    res.json(menu);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch menu',
    });
  }
});

// POST menu item - Admin only
router.post(
  '/:id/menu',
  authenticate,
  isAdmin,
  async (req, res) => {
    try {
      const restaurant = await Restaurant.findById(
        req.params.id
      );

      if (!restaurant) {
        return res.status(404).json({
          message: 'Restaurant not found',
        });
      }

      const { name, price, icon } = req.body;

      const menuItem = await MenuItem.create({
        restaurantId: req.params.id,
        name,
        price,
        icon,
      });

      res.status(201).json(menuItem);

    } catch (error) {
      res.status(400).json({
        message: error.message,
      });
    }
  }
);

// DELETE restaurant - Admin only
router.delete(
  '/:id',
  authenticate,
  isAdmin,
  async (req, res) => {
    try {
      const restaurant = await Restaurant.findByIdAndDelete(
        req.params.id
      );

      if (!restaurant) {
        return res.status(404).json({
          message: 'Restaurant not found',
        });
      }

      await MenuItem.deleteMany({
        restaurantId: req.params.id,
      });

      res.json({
        message: 'Restaurant deleted successfully',
      });

    } catch (error) {
      res.status(500).json({
        message: 'Failed to delete restaurant',
      });
    }
  }
);

module.exports = router;
