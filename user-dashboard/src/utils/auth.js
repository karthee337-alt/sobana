export const generateToken = (user) => {

  const payload = {
    id: 1,
    email: user.email,
    role: 'admin',
    exp: Date.now() + 60 * 60 * 1000
  };

  return btoa(JSON.stringify(payload));
};

export const decodeToken = (token) => {

  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
};