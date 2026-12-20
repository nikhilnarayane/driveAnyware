export function getAllowedOrigins() {
  return (process.env.WEB_ORIGIN || "http://localhost:3000").split(",");
}
