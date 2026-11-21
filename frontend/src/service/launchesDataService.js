/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import axios from "axios";
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

class LaunchesDataService {
  getAll(page = 0, itemsPerPage = 20) {
    return axios.get(
      `${BACKEND_URL}/api/v1/nc582/launches?page=${page}&itemsPerPage=${itemsPerPage}`
    );
  }
  get(id) {
    return axios.get(
    `${BACKEND_URL}/api/v1/nc582/launches/id/${id}`
    );
  }

  find(query, by = "name") {
    return axios.get(
      `${BACKEND_URL}/api/v1/nc582/launches?${by}=${query}`
    );
  }

  createComment(data) {
    return axios.post(`${BACKEND_URL}/api/v1/nc582/launches/comment`, data)
  }

  updateComment(data) {
    return axios.put(`${BACKEND_URL}/api/v1/nc582/launches/comment`, data)
  }

  deleteComment(id, userId) {
    return axios.delete(
      `${BACKEND_URL}/api/v1/nc582/launches/comment`,
      { data: { commentId: id, userId: userId } }
    )
  }
}

export default new LaunchesDataService();
