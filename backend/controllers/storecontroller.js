import Store from '../models/store.js';
import Rating from '../models/rating.js';
import User from '../models/user.js';

// @desc    Create a store (Admin only)
export const createStore = async (req, res) => {
  const { name, email, address, ownerId } = req.body;

  try {
    const owner = await User.findById(ownerId);
    if (!owner || owner.role !== 'owner') {
      return res.status(400).json({ message: 'Invalid store owner' });
    }

    const store = await Store.create({ name, email, address, owner: ownerId });
    res.status(201).json(store);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create store', error: err.message });
  }
};

// @desc    Get all stores (with average rating)
export const getStores = async (req, res) => {
  try {
    const stores = await Store.find().populate('owner', 'name email');
    
    const storesWithRatings = await Promise.all(
      stores.map(async (store) => {
        const ratings = await Rating.find({ store: store._id });
        const avgRating =
          ratings.length > 0
            ? ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length
            : 0;

        return {
          ...store.toObject(),
          avgRating: avgRating.toFixed(2),
        };
      })
    );

    res.json(storesWithRatings);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching stores' });
  }
};

// @desc    Get store by ID with ratings
export const getStoreById = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id).populate('owner', 'name email');
    if (!store) return res.status(404).json({ message: 'Store not found' });

    const ratings = await Rating.find({ store: store._id }).populate('user', 'name email');
    const avgRating = ratings.length
      ? (ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length).toFixed(2)
      : 0;

    res.json({ store, avgRating, ratings });
  } catch (err) {
    res.status(500).json({ message: 'Error getting store details' });
  }
};
