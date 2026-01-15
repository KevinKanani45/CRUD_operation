const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");


require("dotenv").config();

console.log("✅ PORT =", process.env.PORT);
console.log("✅ MONGO_URI =", process.env.MONGO_URI);

const app = express();


app.use(cors());
app.use(express.json());


app.use("/api/users", require("./routes/userRoutes"));

app.get("/", (req, res) => {
  res.send("✅ CRUD API Running...");
});


connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
