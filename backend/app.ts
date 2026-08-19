import express from "express";
import cors from "cors";

import keyRoutes from "./src/routes/keyRoute";
import employee from "./src/routes/employee";
import secureDataRoutes
  from "./src/routes/secureDataRoute";


const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/keys", keyRoutes);
app.use(
  "/api/secure-data",
  secureDataRoutes
);
app.use("/api/employee", employee);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Secure Key API is running",
  });
});



export default app;