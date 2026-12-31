import { randomInt } from "node:crypto";

export const CLASS_CODE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export const CLASS_CODE_LENGTH = 8;

export function generateClassCode(): string {
  let code = "";
  for (let index = 0; index < CLASS_CODE_LENGTH; index += 1) {
    code += CLASS_CODE_ALPHABET[randomInt(CLASS_CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeClassCode(value: string): string {
  return value.trim().toUpperCase();
}

export function isValidClassCodeFormat(value: string): boolean {
  return /^[A-Z0-9]{6,16}$/.test(normalizeClassCode(value));
}
