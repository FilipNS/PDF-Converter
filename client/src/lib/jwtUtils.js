// JWT Helper functions
const JWT_SECRET = 'your-secret-key';

export const createJWT = (payload) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payloadEncoded = btoa(JSON.stringify(payload));
  const signature = btoa(`${header}.${payloadEncoded}.${JWT_SECRET}`);
  return `${header}.${payloadEncoded}.${signature}`;
};

export const verifyJWT = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const payload = JSON.parse(atob(parts[1]));
    
    // Check if token is expired
    if (payload.exp && payload.exp < Date.now() / 1000) {
      return null;
    }
    
    return payload;
  } catch (error) {
    return null;
  }
};