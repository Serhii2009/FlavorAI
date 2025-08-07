const Recipe = require('../models/Recipe');

exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().populate('createdBy', 'username');
    res.json({ success: true, recipes });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

exports.getMyRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ createdBy: req.user._id });
    res.json({ success: true, recipes });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

exports.createRecipe = async (req, res) => {
  try {
    const { title, ingredients, instructions } = req.body;
    if (!title || !ingredients || !instructions) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }
    const recipe = await Recipe.create({
      title,
      ingredients,
      instructions,
      createdBy: req.user._id,
    });
    res.status(201).json({ success: true, recipe });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

exports.rateRecipe = async (req, res) => {
  try {
    const { value } = req.body;
    if (!value || value < 1 || value > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be 1-5.' });
    }
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found.' });
    }
    // Remove previous rating by this user if exists
    recipe.ratings = recipe.ratings.filter(r => r.user.toString() !== req.user._id.toString());
    recipe.ratings.push({ user: req.user._id, value });
    await recipe.save();
    res.json({ success: true, message: 'Recipe rated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};
