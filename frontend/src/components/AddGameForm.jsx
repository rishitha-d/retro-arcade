import React, { useState } from 'react';
import axios from 'axios';

const AddGameForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    embedUrl: '',
    thumbnail: '',
    tags: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim())
      };
      await axios.post('http://localhost:5000/api/games', payload);
      alert('Game added successfully!');
    } catch (error) {
      console.error('Error adding game:', error);
      alert('Failed to add game');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded-lg shadow-md w-full max-w-md mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4">Add New Game</h2>
      <input
        type="text"
        name="title"
        placeholder="Title"
        className="w-full p-2 mb-2 border"
        value={formData.title}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="embedUrl"
        placeholder="Embed URL"
        className="w-full p-2 mb-2 border"
        value={formData.embedUrl}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="thumbnail"
        placeholder="Thumbnail URL"
        className="w-full p-2 mb-2 border"
        value={formData.thumbnail}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="tags"
        placeholder="Tags (comma-separated)"
        className="w-full p-2 mb-2 border"
        value={formData.tags}
        onChange={handleChange}
      />
      <button type="submit" className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Add Game
      </button>
    </form>
  );
};

export default AddGameForm;
