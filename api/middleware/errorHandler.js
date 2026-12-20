import { HttpError } from "../utils/HttpError.js";

export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ error: "Invalid data" });
  }

  return res.status(500).json({ error: "Server error" });
}
