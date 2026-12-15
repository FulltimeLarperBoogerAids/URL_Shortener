import { createHash } from "node:crypto";

const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function bytesToBase62(bytes: Uint8Array, length: number): string {
  let num = 0n;
  for (const byte of bytes) {
    num = (num << 8n) + BigInt(byte);
  }

  let out = "";
  while (num > 0n && out.length < length) {
    out = BASE62[Number(num % 62n)] + out;
    num /= 62n;
  }

  return out.padStart(length, BASE62[0]).slice(-length);
}

export function shortCodeFromString(input: string, length = 6): string {
  const digest = createHash("sha256").update(input, "utf8").digest();
  const byteCount = Math.ceil((length * Math.log(62)) / Math.log(256)) + 2;
  return bytesToBase62(digest.subarray(0, byteCount), length);
}

//made with AI!
