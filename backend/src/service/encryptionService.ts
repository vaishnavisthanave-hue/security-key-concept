import crypto from "crypto";

const getEncryptionKey = (): Buffer => {

  const key = process.env.ENCRYPTION_KEY;

  if (!key) {
    throw new Error("ENCRYPTION_KEY missing");
  }

  return Buffer.from(key, "utf8");
};


export const encryptData = (
  data: string
): string => {

  const key = getEncryptionKey();

  const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    key,
    iv
  );

  let encrypted = cipher.update(
    data,
    "utf8",
    "hex"
  );

  encrypted += cipher.final("hex");

  // IV + encrypted data
  return `${iv.toString("hex")}:${encrypted}`;
};


export const decryptData = (
 encryptedData: string
): string => {

  const key = getEncryptionKey();

  const [ivHex, encryptedText] =
    encryptedData.split(":");

  const iv = Buffer.from(
    ivHex,
    "hex"
  );

  const decipher =
    crypto.createDecipheriv(
      "aes-256-cbc",
      key,
      iv
    );

  let decrypted =
    decipher.update(
      encryptedText,
      "hex",
      "utf8"
    );

  decrypted += decipher.final("utf8");

  return decrypted;
};