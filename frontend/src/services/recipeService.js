import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getAll = async () => {
  const res = await axios.get(`${API_URL}/recipes`);
  return res.data;
};

const getMine = async () => {
  const token = localStorage.getItem('token');
  const res = await axios.get(`${API_URL}/recipes/mine`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

const create = async (data) => {
  const token = localStorage.getItem('token');
  const res = await axios.post(`${API_URL}/recipes`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

const rate = async (id, value) => {
  const token = localStorage.getItem('token');
  const res = await axios.post(`${API_URL}/recipes/${id}/rate`, { value }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

const recipeService = { getAll, getMine, create, rate };
export default recipeService;
