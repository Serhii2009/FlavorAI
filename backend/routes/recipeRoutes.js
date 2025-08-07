const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const auth = require('../middleware/authMiddleware');

router.get('/', recipeController.getAllRecipes);
router.get('/mine', auth, recipeController.getMyRecipes);
router.post('/', auth, recipeController.createRecipe);
router.post('/:id/rate', auth, recipeController.rateRecipe);

module.exports = router;
