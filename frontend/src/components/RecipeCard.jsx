import React from 'react';

const RecipeCard = ({ recipe, onRate }) => {
  const avgRating = recipe.ratings && recipe.ratings.length
    ? (recipe.ratings.reduce((sum, r) => sum + r.value, 0) / recipe.ratings.length).toFixed(1)
    : 'N/A';

  return (
    <div className="recipe-card">
      <h3>{recipe.title}</h3>
      <div className="recipe-meta">
        <span>By: {recipe.createdBy?.username || 'AI'}</span>
        <span>Avg Rating: {avgRating}</span>
      </div>
      <div className="recipe-section">
        <strong>Ingredients:</strong>
        <ul>
          {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
        </ul>
      </div>
      <div className="recipe-section">
        <strong>Instructions:</strong>
        <p>{recipe.instructions}</p>
      </div>
      {onRate && (
        <div className="rating">
          {[1,2,3,4,5].map(star => (
            <span
              key={star}
              className="star"
              onClick={() => onRate(star)}
              style={{ cursor: 'pointer' }}
            >
              ★
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecipeCard;
