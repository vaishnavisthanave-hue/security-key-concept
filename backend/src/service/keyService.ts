import crypto from "crypto";
import fs from "fs";
import path from "path";

import { encryptData, decryptData } from "./encryptionService";
import ApiKey from "../models/ApiKey";

const ENV_PATH = path.resolve(process.cwd(), ".env");


/*
|--------------------------------------------------------------------------
| Generate Same Custom Key
|--------------------------------------------------------------------------
*/

export const generateCustomKey = (
  text: string
): string => {

  return crypto
    .createHash("sha256")
    .update(text)
    .digest("hex");
};


/*
|--------------------------------------------------------------------------
| Encrypt Key
|--------------------------------------------------------------------------
*/

export const encryptKey = (
  key: string
): string => {

  const secret =
    process.env.ENCRYPTION_KEY;

  if (!secret) {
    throw new Error(
      "ENCRYPTION_KEY missing"
    );
  }

  const iv =
    crypto.randomBytes(16);

  const cipher =
    crypto.createCipheriv(
      "aes-256-cbc",
      Buffer.from(secret),
      iv
    );

  let encrypted =
    cipher.update(
      key,
      "utf8",
      "hex"
    );

  encrypted +=
    cipher.final("hex");

  return `${iv.toString("hex")}:${encrypted}`;
};


/*
|--------------------------------------------------------------------------
| Decrypt Key
|--------------------------------------------------------------------------
*/

export const decryptKey = (
  encryptedData: string
): string => {

  const secret =
    process.env.ENCRYPTION_KEY;

  if (!secret) {
    throw new Error(
      "ENCRYPTION_KEY missing"
    );
  }

  const [
    ivHex,
    encryptedText
  ] = encryptedData.split(":");

  const iv =
    Buffer.from(ivHex, "hex");

  const decipher =
    crypto.createDecipheriv(
      "aes-256-cbc",
      Buffer.from(secret),
      iv
    );

  let decrypted =
    decipher.update(
      encryptedText,
      "hex",
      "utf8"
    );

  decrypted +=
    decipher.final("utf8");

  return decrypted;
};


/*
|--------------------------------------------------------------------------
| First Request
|--------------------------------------------------------------------------
*/

export const createKey = async (
  text: string
) => {

  /*
   * 1. Generate custom key
   */

  const customKey =
    generateCustomKey(text);


  /*
   * 2. Encrypt custom key
   */

  const encryptedKey =
    encryptKey(customKey);


  /*
   * 3. Database me sirf text
   */

  await ApiKey.create({
    name: text,
     keyHash: text,
    active: true,
  });


  /*
   * 4. Encrypted key .env me save
   */

  let envContent =
    fs.readFileSync(
      ENV_PATH,
      "utf8"
    );


  if (
    /^ENCRYPTED_API_KEY=/m.test(
      envContent
    )
  ) {

    envContent =
      envContent.replace(
        /^ENCRYPTED_API_KEY=.*$/m,
        `ENCRYPTED_API_KEY=${encryptedKey}`
      );

  } else {

    envContent +=
      `\nENCRYPTED_API_KEY=${encryptedKey}\n`;
  }


  fs.writeFileSync(
    ENV_PATH,
    envContent,
    "utf8"
  );
};


/*
|--------------------------------------------------------------------------
| Verify Request
|--------------------------------------------------------------------------
*/

export const verifyKey = (
  text: string
): boolean => {

  /*
   * Frontend ke text se same key
   */

  const frontendGeneratedKey =
    generateCustomKey(text);


  /*
   * .env se encrypted key
   */

  const encryptedKey =
    process.env.ENCRYPTED_API_KEY;

  if (!encryptedKey) {
    throw new Error(
      "ENCRYPTED_API_KEY missing"
    );
  }


  /*
   * Decrypt
   */

  const envGeneratedKey =
    decryptKey(encryptedKey);


  /*
   * Compare
   */

  return (
    frontendGeneratedKey ===
    envGeneratedKey
  );
};

export const verifyencryptKey = (
  frontendEncryptedKey: string
): boolean => {

  // .env se encrypted key

  const serverEncryptedKey =
    process.env.ENCRYPTED_API_KEY;


  if (!serverEncryptedKey) {

    throw new Error(
      "ENCRYPTED_API_KEY missing"
    );

  }


  if (!frontendEncryptedKey) {

    throw new Error(
      "Frontend encrypted key missing"
    );

  }


  // Frontend encrypted key decrypt

  const frontendKey =
    decryptData(
      frontendEncryptedKey
    );


  // Server encrypted key decrypt

  const serverKey =
    decryptData(
      serverEncryptedKey
    );


  // Compare

  return (
    frontendKey === serverKey
  );

};