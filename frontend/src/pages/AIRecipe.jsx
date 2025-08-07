import React, { useState } from 'react';
import aiService from '../services/aiService';

const AIRecipe = () => {
  const [ingredients, setIngredients] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const res = await aiService.generateRecipe(ingredients.split(',').map(i => i.trim()).filter(Boolean));
      setResult(res.recipe);
    } catch (err) {
      setError('Failed to generate recipe.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Generate Recipe with AI</h2>
      <form onSubmit={handleSubmit} className="ai-form">
        <input
          type="text"
          placeholder="Enter ingredients, comma separated"
          value={ingredients}
          onChange={e => setIngredients(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>{loading ? 'Generating...' : 'Generate'}</button>
      </form>
      {error && <div className="error">{error}</div>}
      {result && (
        <div className="ai-result">
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
};

export default AIRecipe;
