import axios from 'axios';

axios.defaults.withCredentials = true;

export const auth = {
  async me() {
    try {
      const { data } = await axios.get('/auth/me');
      return data;
    } catch {
      return null;
    }
  },
  async logout() {
    try {
      await axios.post('/auth/logout');
    } catch {}
  }
};

export const api = {
  async getTopSearches() {
    try {
      const { data } = await axios.get('/api/top-searches');
      return data;
    } catch {
      return [];
    }
  },
  async search(term) {
    const { data } = await axios.post('/api/search', { term });
    return data;
  },
  async getHistory() {
    try {
      const { data } = await axios.get('/api/history');
      return data;
    } catch {
      return [];
    }
  }
};


