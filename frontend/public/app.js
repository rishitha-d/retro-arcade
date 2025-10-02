const grid = document.getElementById('gameGrid');

fetch('http://localhost:5000/api/games')
  .then(response => response.json())
  .then(games => {
    games.forEach(game => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <img src="${game.thumbnail}" alt="${game.title}" />
        <h3>${game.title}</h3>
        <p>Tags: ${game.tags || 'None'}</p>
        <a href="${game.embedUrl}" target="_blank">Play</a>
      `;

      grid.appendChild(card);
    });
  })
  .catch(err => {
    grid.innerHTML = '<p>Failed to load games.</p>';
    console.error(err);
  });
