const API_URL = fetch("https://jsonplaceholder.typicode.com/users")

export const api = {
  getUsers: async () => {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  },
  
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@example.com' && password === 'password123') {
          resolve({
            success: true,
            user: { id: 1, name: 'Admin User', email: 'admin@example.com' },
            token: 'mock-jwt-token-12345'
          });
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 1000);
    });
  },
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};