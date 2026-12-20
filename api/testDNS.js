
import "dotenv/config";
import dns from "node:dns/promises";

const uri = process.env.MONGODB_URI;

if (!uri?.startsWith("mongodb+srv://")) {
  console.error("MONGODB_URI must be set to an mongodb+srv:// URI.");
  process.exitCode = 1;
} else {
  try {
    const hostname = new URL(uri).hostname;
    const records = await dns.resolveSrv(`_mongodb._tcp.${hostname}`);
    console.log(`MongoDB SRV lookup succeeded (${records.length} record(s)).`);
  } catch (error) {
    console.error("MongoDB SRV lookup failed:", error.code || error.name);
    process.exitCode = 1;
  }
}
