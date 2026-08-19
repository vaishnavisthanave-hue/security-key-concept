import crypto from "crypto";
import fs from "fs";
import path from "path";

const publicKeyPath = path.join(
  process.cwd(),
  "keys",
  "public.pem"
);

const privateKeyPath = path.join(
  process.cwd(),
  "keys",
  "private.pem"
);

export const encryptKey = (
  plainKey: string
): string => {
  const publicKey = fs.readFileSync(
    publicKeyPath,
    "utf8"
  );

  const encrypted = crypto.publicEncrypt(
    {
      key: publicKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256",
    },
    Buffer.from(plainKey, "utf8")
  );

  return encrypted.toString("base64");
};

export const decryptKey = (
  encryptedKey: string
): string => {
  const privateKey = fs.readFileSync(
    privateKeyPath,
    "utf8"
  );

  const decrypted = crypto.privateDecrypt(
    {
      key: privateKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256",
    },
    Buffer.from(encryptedKey, "base64")
  );

  return decrypted.toString("utf8");
};

export const getPublicKey = (): string => {
  return fs.readFileSync(
    publicKeyPath,
    "utf8"
  );
};