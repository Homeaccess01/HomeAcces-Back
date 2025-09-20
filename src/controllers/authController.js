import authService from "../services/authService.js";
import { success } from "../red/response.js";

// LOGIN: valida credenciales y devuelve tokens en body
const loginController = async (req, res, next) => {
  try {
    const credentials = req.body;
    const result = await authService.authenticateUser(credentials);

    success(req, res, {
      session: result.session,
      user: result.user,
      accessToken: result.token,     // token corto
      refreshToken: result.refreshToken, // token largo
    }, 200);
  } catch (error) {
    next(error);
  }
};

// REGISTRO usuario normal
const registerController = async (req, res, next) => {
  try {
    const data = await authService.registerUser(req.body);
    success(req, res, data, 200);
  } catch (error) {
    next(error);
  }
};

// REGISTRO admin
const registerControllerAdmin = async (req, res, next) => {
  try {
    const data = await authService.registerUserAdmin(req.body);
    success(req, res, data, 200);
  } catch (error) {
    next(error);
  }
};

// REFRESH: genera nuevo accessToken desde refreshToken
const refreshToken = async (req, res, next) => {
  try {
    const result = await authService.refreshAccessToken(req);
    success(req, res, {
      session: true,
      accessToken: result.token,
      user: result.user,
    }, 200);
  } catch (error) {
    next(error);
  }
};

// VERIFICAR sesión usando accessToken
const verifySession = async (req, res, next) => {
  try {
    const result = await authService.verifySession(req);
    success(req, res, {
      session: result.session,
      user: result.user,
    }, 200);
  } catch (error) {
    next(error);
  }
};

// LOGOUT: front debe borrar localStorage
const logout = async (req, res, next) => {
  try {
    const result = await authService.logout(req);
    success(req, res, result, 200);
  } catch (error) {
    next(error);
  }
};

export default {
  loginController,
  registerController,
  registerControllerAdmin,
  refreshToken,
  verifySession,
  logout,
};
