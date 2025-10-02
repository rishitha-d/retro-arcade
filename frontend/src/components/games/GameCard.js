import React from 'react';
import { Card, CardMedia, CardContent, Typography } from '@mui/material';
import GameRating from './GameRating';

const GameCard = ({ game }) => {
  return (
    <Card sx={{ maxWidth: 345, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="140"
        image={game.thumbnail}
        alt={game.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div">
          {game.title}
        </Typography>
        <GameRating gameId={game.game_id} />
        <Typography variant="body2" color="text.secondary">
          {game.tags}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default GameCard;