const HASH_ALGORITHM = "SHA-256";
const PBKDF2_ITERATIONS = 100_000;
const PBKDF2_BITS = 256;

function textBytes(value: string): Uint8Array {
  return new TextEncoder().encode(value);
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", textBytes(password), "PBKDF2", false, [
    "deriveBits"
  ]);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: HASH_ALGORITHM,
      salt: textBytes(salt),
      iterations: PBKDF2_ITERATIONS
    },
    key,
    PBKDF2_BITS
  );

  return `pbkdf2:${PBKDF2_ITERATIONS}:${toHex(bits)}`;
}

export async function verifyPassword(
  password: string,
  salt: string,
  hash: string
): Promise<boolean> {
  return (await hashPassword(password, salt)) === hash;
}

export async function hashToken(token: string): Promise<string> {
  return toHex(await crypto.subtle.digest(HASH_ALGORITHM, textBytes(token)));
}
