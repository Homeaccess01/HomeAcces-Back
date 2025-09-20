import jwt from "jsonwebtoken";
import config from "../config.js";

const secret = config.jwt.secret;

// Crear un token JWT
const assignToken = (data, settings) => {
  return jwt.sign(data, secret, settings);
};

// Verificar un token JWT
function verifyToken(token) {
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    throw new Error("Token inválido o expirado");
  }
}

// Middleware para verificar token y roles
const checkAuth = (rolesPermitidos = []) => {
  return (req, res, next) => {
    try {
      // Extraer token desde el header Authorization: Bearer <token>
      const token = decodeTokenFromHeaders(req);

      const decoded = verifyToken(token);
      req.user = decoded; // datos del usuario en la request

      // Verificar roles si se especifican
      if (rolesPermitidos.length > 0) {
        const userRole = decoded.rol;
        if (!rolesPermitidos.includes(userRole)) {
          throw new Error("Permiso denegado, rol no autorizado");
        }
      }

      next();
    } catch (error) {
      res.status(403).json({
        message: error.message || "Permiso denegado o no autorizado",
      });
    }
  };
};

// Extrae el token desde headers
function decodeTokenFromHeaders(req) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    throw new Error("Token no proporcionado en el header");
  }

  if (!authHeader.startsWith("Bearer ")) {
    throw new Error("Formato de token inválido");
  }

  return authHeader.split(" ")[1]; 
}

export default {
  assignToken,
  checkAuth,
};
