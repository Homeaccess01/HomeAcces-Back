import app from "./app.js";
import "./db/mongodb.js"; 
import User from "./models/User.js";

async function createDefaultAdmin() {
  const email = process.env.DEFAULT_ADMIN_EMAIL || "admin@system.com";
  const password = process.env.DEFAULT_ADMIN_PASSWORD || "SuperSecret123";
  const rol = "superadmin";

  const exists = await User.findOne({ email });
  if (!exists) {
    const user = new User({
      email,
      password: await new User().encryptPassword(password),
      rol,
    });
    await user.save();
    console.log(`Default superadmin created: ${email}`);
  } else {
    console.log("Superadmin already exists");
  }
}

app.listen(app.get("port"), async () => {
  await createDefaultAdmin();
  console.log("Server listening on port", app.get("port"));
});
