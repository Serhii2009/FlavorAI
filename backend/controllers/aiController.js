const axios = require('axios');

exports.generateRecipe = async (req, res) => {
  try {
    const { ingredients } = req.body;
    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ success: false, message: 'Ingredients are required.' });
    }
    const prompt = `Create a detailed recipe using only these ingredients: ${ingredients.join(', ')}. Format: Title, Ingredients, Instructions.`;
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model: 'openai/gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 500
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    const aiText = response.data.choices[0].message.content;
    res.json({ success: true, recipe: aiText });
  } catch (err) {
    res.status(500).json({ success: false, message: 'AI generation failed.' });
  }
};
