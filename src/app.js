import express from "express";
import config from "./config.js";
import errors from "./red/errors.js";
import cors from "cors";
import v1AuthRoutes from "./v1/routes/authRoutes.js";
import v1PersonRoutes from "./v1/routes/personRoutes.js";
import v1ApartmentRoutes from "./v1/routes/apartmentRoutes.js";
import v1TowerRoutes from "./v1/routes/towerRoutes.js";
import authSecurity from "./middlawares/authSecurity.js";
import cookieParser from "cookie-parser";

const app = express();

// --------- Middleware base ---------
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

// --------- Ruta de bienvenida ---------
app.get("/", (req, res) => {
  res
    .status(200)
    .send("Bienvenido al servidor, está funcionando correctamente.");
});

// --------- Protección de rutas específicas ---------
app.use("/api/v1/auth/me", authSecurity.checkAuth());
app.use("/api/v1/auth/logout", authSecurity.checkAuth());

// Proteger CRUD de los 3 modelos completos
// app.use("/api/v1/persons", authSecurity.checkAuth(['superadmin']));
// app.use("/api/v1/apartments", authSecurity.checkAuth(['superadmin']));
// app.use("/api/v1/towers", authSecurity.checkAuth(['superadmin']));

app.use("/api/v1/persons", authSecurity.checkAuth());
app.use("/api/v1/apartments", authSecurity.checkAuth());
app.use("/api/v1/towers", authSecurity.checkAuth());

// --------- Puerto ---------
app.set("port", config.app.port);

// --------- Rutas API ---------
app.use("/api/v1/auth", v1AuthRoutes);
app.use("/api/v1/persons", v1PersonRoutes);
app.use("/api/v1/apartments", v1ApartmentRoutes);
app.use("/api/v1/towers", v1TowerRoutes);

// --------- Manejo de errores ---------
app.use(errors);

export default app;
