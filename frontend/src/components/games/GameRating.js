import React, { useState } from 'react';
import { Box, Rating, TextField, Button, Typography } from '@mui/material';
import axios from 'axios';

const ReviewForm = ({ gameId, onReviewSubmit }) => {
  const [rating, setRating] = useState(3);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `/api/games/${gameId}/reviews`,
        { rating, comment },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      onReviewSubmit(response.data);
      setComment('');
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
      <Typography variant="h6" gutterBottom>Leave a Review</Typography>
      <Box sx={{ mb: 2 }}>
        <Rating
          value={rating}
          onChange={(e, newValue) => setRating(newValue)}
          precision={0.5}
          size="large"
        />
      </Box>
      <TextField
        label="Your review"
        fullWidth
        multiline
        rows={4}
        variant="outlined"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button type="submit" variant="contained" color="primary">
        Submit Review
      </Button>
    </Box>
  );
};

export default ReviewForm;