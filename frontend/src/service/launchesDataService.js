/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import axios from "axios";

// All requests to the backend API.
const API = `${process.env.REACT_APP_BACKEND_URL}/api/v1/nc582/launches`;

const LaunchesDataService = {
  getAll: (page, itemsPerPage) => axios.get(`${API}?page=${page}&itemsPerPage=${itemsPerPage}`),
  get: (id) => axios.get(`${API}/id/${id}`),
  createComment: (data) => axios.post(`${API}/comment`, data),
  updateComment: (data) => axios.put(`${API}/comment`, data),
  deleteComment: (commentId, userId) =>
    axios.delete(`${API}/comment`, { data: { commentId, userId } }),
};

export default LaunchesDataService;
