import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const generateRecipe = async (ingredients) => {
  const res = await axios.post(`${API_URL}/ai/generate`, { ingredients });
  return res.data;
};

const aiService = { generateRecipe };
export default aiService;
