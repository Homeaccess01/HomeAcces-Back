import bcrypt from "bcryptjs";
import config from "../config.js";
import auth from "../auth/index.js";
import utils from "../utils/index.js";
import User from "../models/User.js";
import {
  AuthError,
  NotFoundError,
  ValidationError,
} from "../red/customErros.js";

const { assignToken, assignRefreshToken, verifyToken } = auth;

// LOGIN
const authenticateUser = async (credentials) => {
  const { username, password } = credentials;
  if (!username || !password) throw new ValidationError("Faltan datos.");

  const email = username.trim().toLowerCase();
  const foundUser = await User.findOne({ email });
  if (!foundUser) throw new NotFoundError("Usuario o contraseña incorrectos.");

  // Validar contraseña
  const valid = await bcrypt.compare(password, foundUser.password);
  if (!valid) throw new AuthError("Usuario o contraseña incorrectos.", 401);

  // Crear payload para tokens
  const payload = { user: foundUser.email, user_id: foundUser._id, rol: foundUser.rol };

  // Access y Refresh tokens
  const token = assignToken(payload, { expiresIn: config.jwt.expiration });
  const refreshToken = assignRefreshToken(payload);

  return { token, refreshToken, session: true, user: { email: foundUser.email, rol: foundUser.rol } };
};

// VERIFICAR sesión con accessToken
const verifySession = async (req) => {
  const { user } = req;
  const found = await User.findOne({ email: user.user });
  if (!found) throw new NotFoundError("Usuario no encontrado.");
  return { session: true, user: { email: found.email, rol: found.rol } };
};

// REFRESH token -> nuevo accessToken
const refreshAccessToken = async (req) => {
  const authHeader = req.headers.authorization || "";
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.substring(7) : null;
  const incoming = req.body?.refreshToken || bearer;
  if (!incoming) throw new AuthError("Refresh token requerido.", 401);

  // Validar refresh
  const decoded = verifyToken(incoming, { type: "refresh" });
  const foundUser = await User.findById(decoded.user_id);
  if (!foundUser) throw new NotFoundError("Usuario no encontrado.");

  const payload = { user: foundUser.email, user_id: foundUser._id, rol: foundUser.rol };
  const token = assignToken(payload, { expiresIn: config.jwt.expiration });

  return { token, user: { email: foundUser.email, rol: foundUser.rol } };
};

// LOGOUT
const logout = async () => {
  return { session: false };
};

// REGISTRO normal
const registerUser = async (userData) => {
  const { password, email, rol } = userData;
  if (!password || !email || !rol) throw new ValidationError("Faltan datos.");
  if (!utils.validateEmail(email)) throw new ValidationError("Correo inválido.");

  const exists = await User.findOne({ email });
  if (exists) throw new ValidationError("Correo ya en uso.");

  // Guardar exactamente el rol recibido
  const user = new User({ email, password, rol });
  user.password = await user.encryptPassword(password);
  await user.save();

  return { message: "Usuario registrado con éxito.", success: true, user: { email, rol } };
};

// REGISTRO admin
const registerUserAdmin = async (userData) => {
  const { password, email, rol } = userData;
  if (!password || !email || !rol) throw new ValidationError("Faltan datos.");
  if (!utils.validateEmail(email)) throw new ValidationError("Correo inválido.");

  const exists = await User.findOne({ email });
  if (exists) throw new ValidationError("Correo ya en uso.");

  const user = new User({ email, password, rol });
  user.password = await user.encryptPassword(password);
  await user.save();

  return { message: "Usuario registrado con éxito.", success: true, user: { email, rol } };
};

export default {
  authenticateUser,
  verifySession,
  refreshAccessToken,
  registerUser,
  registerUserAdmin,
  logout,
};
