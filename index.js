const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");

const app = express();
app.use(cors());
app.use(express.json()); // Biar bisa nerima input data JSON

require("./schema/note"); // Manggil schema biar tabelnye ke-create otomatis

const noteRoutes = require("./routes/noteRoutes");
app.use("/api/v1/notes", noteRoutes);

app.get("/", (req, res) => {
  res.send("Server Notes App udah jalan ye Mon!");
});

// Sync Database dan Jalankan Server
const port = process.env.PORT || 3000;
sequelize.sync().then(() => {
  console.log("Database MySQL udah nyambung dan tabel siap, BHAP!");
  app.listen(port, () => console.log(`Server ngacir di port ${port} pak!`));
}).catch(err => {
  console.error("Waduh error DB nih:", err);
});