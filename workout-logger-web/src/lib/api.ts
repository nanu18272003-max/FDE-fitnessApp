import { MOCK_WORKOUTS, MOCK_EXERCISES, MOCK_USERS } from './mockDb';

class MockApi {
  async get(url: string) {
    const normalizedUrl = url.startsWith('/') ? url : '/' + url;

    if (normalizedUrl.includes('/workouts/user/1/all')) {
      return { data: MOCK_WORKOUTS };
    }
    if (normalizedUrl.includes('/workouts/user/1/last')) {
      return { data: MOCK_WORKOUTS.slice(0, 3) };
    }
    if (normalizedUrl.includes('/exercises')) {
      return { data: MOCK_EXERCISES };
    }
    if (normalizedUrl.includes('/users/1')) {
      return { data: MOCK_USERS[0] };
    }
    if (normalizedUrl.includes('/users')) {
      return { data: MOCK_USERS };
    }
    
    const match = normalizedUrl.match(/\/workouts\/user\/[^\/]+\/([a-zA-Z0-9-]+)/);
    if (match) {
        const id = match[1];
        const workout = MOCK_WORKOUTS.find(w => w.id === id);
        return { data: workout || { id, exercises: [] } };
    }
    
    return { data: [] };
  }

  async post(url: string, data: any) {
    const normalizedUrl = url.startsWith('/') ? url : '/' + url;
    if (normalizedUrl.includes('/workouts')) {
        const newWorkout = { ...data, id: "w" + Math.random().toString(36).substr(2, 9), date: new Date().toISOString() };
        MOCK_WORKOUTS.unshift(newWorkout);
        return { data: newWorkout };
    }
    return { data: {} };
  }

  async put(url: string, data: any) {
    return { data: {} };
  }

  async delete(url: string) {
    const normalizedUrl = url.startsWith('/') ? url : '/' + url;
    if (normalizedUrl.includes('/workouts/')) {
        const id = normalizedUrl.split('/').pop();
        const index = MOCK_WORKOUTS.findIndex(w => w.id === id);
        if (index > -1) MOCK_WORKOUTS.splice(index, 1);
    }
    return { data: {} };
  }
}

export const api = new MockApi();
export const apiWithAuth = (token?: string) => new MockApi();