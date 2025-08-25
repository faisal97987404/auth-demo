/**
 * Minimal AES-256-CBC style symmetric encryption using Web Crypto is not native here;
 * For simplicity, we'll "wrap" payloads in base64 JSON and allow TLS to protect in transit.
 * If you need true encryption, integrate a proven library end-to-end.
 */
export function wrap(dataObj) {
  // Encode JSON -> base64 string so clients can "unwrap"
  const json = JSON.stringify(dataObj);
  return Buffer.from(json, "utf8").toString("base64");
}

export function unwrap(b64) {
  const json = Buffer.from(b64, "base64").toString("utf8");
  return JSON.parse(json);
}
