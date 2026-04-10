import { verifyToken } from '../utils/tokenUtils.js';

// Middleware optionnel : identifie l'utilisateur s'il est connecté, mais ne bloque pas
const optionalAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    const decoded = verifyToken(token, process.env.JWT_SECRET);
    if (decoded) req.userId = decoded.userId;
  }
  next();
};

export default optionalAuth;
