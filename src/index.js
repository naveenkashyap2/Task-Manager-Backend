import express from "express";
import session from "express-session";
import  dotenv  from 'dotenv';
import  cookieParser  from "cookie-parser";

import authRoute from "./routes/auth.routes.js"
import taskRoute from "./routes/task.routes.js"



dotenv.config();

const app = express();

// !------------Session code --------------\\

app.use(express.json());
app.use(session({
  secret: "your-secret-key",
  resave: false,
  saveUninitialized: false,
  cookie:{
    httpOnly: true,
    secure: false,
    maxAge: 1000*60*60*24   // 1 day
  }
}));

const PORT = process.env.PORT || 3000
















// Home Route
app.get("/", (req, res) => {
  res.send("Server is Running... 🌍  ");
});


app.use("/auth", authRoute);
app.use("/task", taskRoute);

















app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});
