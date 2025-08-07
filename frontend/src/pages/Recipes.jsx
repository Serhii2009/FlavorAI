import React, { useEffect, useState } from 'react';
import recipeService from '../services/recipeService';
import RecipeCard from '../components/RecipeCard';

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const res = await recipeService.getAll();
      setRecipes(res.recipes);
    } catch (err) {
      setError('Failed to load recipes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleRate = async (id, value) => {
    try {
      await recipeService.rate(id, value);
      fetchRecipes();
    } catch (err) {
      setError('Failed to rate recipe.');
    }
  };

  return (
    <div className="container">
      <h2>All Recipes</h2>
      {error && <div className="error">{error}</div>}
      {loading ? <div>Loading...</div> : (
        <div className="recipe-list">
          {recipes.length === 0 ? <div>No recipes found.</div> : recipes.map(r => (
            <RecipeCard key={r._id} recipe={r} onRate={token ? v => handleRate(r._id, v) : null} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Recipes;
