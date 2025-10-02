const express = require('express');
const router = express.Router();
const { Review, Game, User } = require('../models');
const auth = require('../middleware/auth');

// Submit a review
router.post('/games/:id/reviews', auth, async (req, res) => {
  try {
    const game = await Game.findByPk(req.params.id);
    if (!game) {
      return res.status(404).send({ error: 'Game not found' });
    }

    const review = await Review.create({
      user_id: req.user.user_id,
      game_id: req.params.id,
      rating: req.body.rating,
      comment: req.body.comment
    });

    const reviewWithUser = await Review.findByPk(review.review_id, {
      include: [{
        model: User,
        attributes: ['user_id', 'username']
      }],
      attributes: { exclude: ['password_hash'] }
    });

    res.status(201).send(reviewWithUser);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// Get all reviews for a game
router.get('/games/:id/reviews', async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { game_id: req.params.id },
      include: [{
        model: User,
        attributes: ['user_id', 'username']
      }],
      order: [['created_at', 'DESC']],
      attributes: { exclude: ['password_hash'] }
    });

    res.send(reviews);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// Get average rating for a game
router.get('/games/:id/average-rating', async (req, res) => {
  try {
    const result = await Review.findOne({
      where: { game_id: req.params.id },
      attributes: [
        [sequelize.fn('AVG', sequelize.col('rating')), 'averageRating'],
        [sequelize.fn('COUNT', sequelize.col('review_id')), 'reviewCount']
      ],
      raw: true
    });

    res.send({
      averageRating: result.averageRating ? parseFloat(result.averageRating) : null,
      reviewCount: result.reviewCount || 0
    });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// Delete a review (only by owner or admin)
router.delete('/reviews/:id', auth, async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id);
    
    if (!review) {
      return res.status(404).send({ error: 'Review not found' });
    }

    if (review.user_id !== req.user.user_id) {
      return res.status(403).send({ error: 'Not authorized' });
    }

    await review.destroy();
    res.send({ message: 'Review deleted' });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

module.exports = router;