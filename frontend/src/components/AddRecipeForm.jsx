import React, { useState } from 'react';

const AddRecipeForm = ({ onSubmit, loading }) => {
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      ingredients: ingredients.split(',').map(i => i.trim()).filter(Boolean),
      instructions
    });
  };

  return (
    <form className="add-recipe-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input type="text" placeholder="Ingredients (comma separated)" value={ingredients} onChange={e => setIngredients(e.target.value)} required />
      <textarea placeholder="Instructions" value={instructions} onChange={e => setInstructions(e.target.value)} required />
      <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Recipe'}</button>
    </form>
  );
};

export default AddRecipeForm;
