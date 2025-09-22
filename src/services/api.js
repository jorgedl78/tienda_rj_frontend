// API service for garments
import { API_CONFIG } from '../config/api';

const API_BASE_URL = API_CONFIG.BASE_URL;

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Garments API methods
  async getGarments() {
    return this.request('/garments');
  }

  async getGarmentById(id) {
    return this.request(`/garments/${id}`);
  }

  async createGarment(garmentData) {
    return this.request('/garments', {
      method: 'POST',
      body: JSON.stringify(garmentData),
    });
  }

  async updateGarment(id, garmentData) {
    return this.request(`/garments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(garmentData),
    });
  }

  async deleteGarment(id) {
    return this.request(`/garments/${id}`, {
      method: 'DELETE',
    });
  }
}

export default new ApiService();
