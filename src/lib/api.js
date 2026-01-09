const API_URL = 'https://5581bcd9c7ae.ngrok-free.app';

/**
 * API client with automatic cookie handling
 */
class ApiClient {
  async request(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  // Auth
  async register(email, password, name, timezone) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, timezone }),
    });
  }

  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  // Availability
  async getWeeklyAvailability() {
    return this.request('/availability/weekly');
  }

  async createWeeklyAvailability(dayOfWeek, startTime, endTime) {
    return this.request('/availability/weekly', {
      method: 'POST',
      body: JSON.stringify({ dayOfWeek, startTime, endTime }),
    });
  }

  async updateWeeklyAvailability(id, data) {
    return this.request(`/availability/weekly/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteWeeklyAvailability(id) {
    return this.request(`/availability/weekly/${id}`, {
      method: 'DELETE',
    });
  }

  async getDateOverrides() {
    return this.request('/availability/overrides');
  }

  async createDateOverride(date, startTime, endTime, unavailable) {
    return this.request('/availability/overrides', {
      method: 'POST',
      body: JSON.stringify({ date, startTime, endTime, unavailable }),
    });
  }

  async deleteDateOverride(id) {
    return this.request(`/availability/overrides/${id}`, {
      method: 'DELETE',
    });
  }

  // Busy blocks
  async getBusyBlocks() {
    return this.request('/busy-blocks');
  }

  async createBusyBlock(startTime, endTime, title) {
    return this.request('/busy-blocks', {
      method: 'POST',
      body: JSON.stringify({ startTime, endTime, title }),
    });
  }

  async deleteBusyBlock(id) {
    return this.request(`/busy-blocks/${id}`, {
      method: 'DELETE',
    });
  }

  // Meetings
  async getMeetings() {
    return this.request('/meetings');
  }

  // Logs
  async getLogs(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/logs${queryString ? `?${queryString}` : ''}`);
  }

  // Chat - returns EventSource for SSE
  async chat(message, conversationHistory = []) {
    const response = await fetch(`${API_URL}/chat`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, conversationHistory }),
    });

    if (!response.ok) {
      throw new Error('Chat request failed');
    }

    return response.body;
  }
}

export const api = new ApiClient();
