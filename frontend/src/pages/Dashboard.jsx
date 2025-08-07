import React, { useEffect, useState } from 'react';
import recipeService from '../services/recipeService';
import RecipeCard from '../components/RecipeCard';
import AddRecipeForm from '../components/AddRecipeForm';

const Dashboard = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addLoading, setAddLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const res = await recipeService.getMine();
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

  const handleAddRecipe = async (data) => {
    setAddLoading(true);
    setError('');
    try {
      await recipeService.create(data);
      fetchRecipes();
    } catch (err) {
      setError('Failed to add recipe.');
    } finally {
      setAddLoading(false);
    }
  };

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
      <h2>My Dashboard</h2>
      <AddRecipeForm onSubmit={handleAddRecipe} loading={addLoading} />
      {error && <div className="error">{error}</div>}
      {loading ? <div>Loading...</div> : (
        <div className="recipe-list">
          {recipes.length === 0 ? <div>No recipes yet.</div> : recipes.map(r => (
            <RecipeCard key={r._id} recipe={r} onRate={v => handleRate(r._id, v)} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
