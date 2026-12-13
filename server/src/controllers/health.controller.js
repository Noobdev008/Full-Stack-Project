
import mongoose from "mongoose";

export const healthCheck = (req, res) => {
  const isDatabaseConnected =
    mongoose.connection.readyState === 1;

  return res.status(200).json({
    success: true,
    message: "TalentAI API is running",
    database: isDatabaseConnected
      ? "connected"
      : "disconnected",
    timestamp: new Date().toISOString()
  });
};
