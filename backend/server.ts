import dotenv from "dotenv";

dotenv.config();

import app from "./app";
import sequelize from "./src/config/database";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();

    console.log(
      "MySQL database connected successfully"
    );

    await sequelize.sync();

    console.log(
      "Database tables synchronized"
    );

    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });

  } catch (error) {
    console.error(
      "Unable to start server:",
      error
    );
  }
};

startServer();