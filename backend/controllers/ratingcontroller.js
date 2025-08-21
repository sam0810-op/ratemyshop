import Rating from '../models/rating.js';

// @desc    Submit or update rating
export const submitRating = async (req, res) => {
  const { storeId, rating } = req.body;
  const userId = req.user._id;

  try {
    let existing = await Rating.findOne({ user: userId, store: storeId });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: 'Rating updated', rating: existing });
    }

    const newRating = await Rating.create({ store: storeId, user: userId, rating });
    res.status(201).json({ message: 'Rating submitted', rating: newRating });
  } catch (err) {
    res.status(500).json({ message: 'Error submitting rating' });
  }
};

// @desc    Get user's rating for a specific store
export const getUserRating = async (req, res) => {
  try {
    const rating = await Rating.findOne({
      store: req.params.storeId,
      user: req.user._id,
    });

    if (!rating) return res.json({ rating: null });

    res.json({ rating });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching rating' });
  }
};
