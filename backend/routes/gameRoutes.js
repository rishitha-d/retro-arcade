const express = require('express');
const router = express.Router();
const Game = require('../models/Game');

router.get('/', async (req, res) => {
  console.log('--- /api/games route hit ---'); // <--- Add this line
  try {
    console.log('Fetching all games...');
    const games = await Game.findAll();
    res.json(games);
  } catch (err) {
    console.error('Error fetching games:', err); // This should print the error!
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});


router.post('/', async (req, res) => {
  try {
    const game = await Game.create(req.body);
    res.status(201).json(game);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Bulk insert multiple games
router.post('/bulk', async (req, res) => {
  try {
    const gamesArray = req.body.games;
    if (!Array.isArray(gamesArray)) {
      return res.status(400).json({ error: 'Invalid input, expected an array of games' });
    }

    const insertedGames = await Game.bulkCreate(gamesArray);
    res.status(201).json({ message: `${insertedGames.length} games inserted successfully.` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
