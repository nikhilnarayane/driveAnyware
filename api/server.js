import "dotenv/config";
import { connectDatabase } from "./config/database.js";
import { createApp } from "./app.js";

await connectDatabase();

const app = createApp();
const port = process.env.PORT || 4000;

app.listen(port, "0.0.0.0", () => {
  console.log(`DriveAnyware API listening on port ${port}`);
});
