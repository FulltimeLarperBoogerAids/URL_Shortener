export function decodeBase64UrlToUrl(base64Url: string): string {
  if (typeof base64Url !== "string") {
    throw new TypeError("Expected a Base64URL string");
  }

  // Convert URL-safe characters (- and _) back to standard Base64 (+ and /)
  let base64 = base64Url.trim().replace(/-/g, "+").replace(/_/g, "/");

  // Restore missing '=' padding to a multiple of 4
  const padLength = (4 - (base64.length % 4)) % 4;
  base64 += "=".repeat(padLength);

  // Decode Base64 to UTF-8 string
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  const decodedUrl = new TextDecoder("utf-8", { fatal: true }).decode(bytes);

  // Validate that the decoded string is a well-formed URL
  return new URL(decodedUrl).toString();
}

// Made with AI
