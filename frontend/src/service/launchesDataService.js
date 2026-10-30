/*
Nino (Nintsi) Chkhaidze
October 30, 2026
Phase 4
IT302, 001 Section
nc582@njit.edu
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
}

export default new LaunchesDataService();
