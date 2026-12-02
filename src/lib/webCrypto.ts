/**
 * Real browser-native Web Crypto API utilities:
 * - PBKDF2 (120,000 iterations, SHA-256, 16-byte random salt) for local account password hashing
 * - Constant-time byte comparison for password verification
 * - PBKDF2 (100,000 iterations, SHA-256) + AES-GCM (256-bit) authenticated encryption for Private Journal
 * - SHA-256 salted hash for optional Stealth Mode PIN lock (never stores raw PIN)
 */

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export function isWebCryptoAvailable(): boolean {
  return typeof window !== 'undefined' && !!window.crypto?.subtle;
}

/**
 * Hash a user password locally using PBKDF2-SHA256 (120,000 iterations) with a random 16-byte salt.
 * Never stores plaintext passwords anywhere in IndexedDB or localStorage.
 */
export async function hashPasswordLocally(
  password: string
): Promise<{ hash: string; salt: string; algorithm: 'PBKDF2-SHA256-120k' }> {
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const baseKey = await window.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const derivedBits = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt as BufferSource,
      iterations: 120000,
      hash: 'SHA-256',
    },
    baseKey,
    256
  );

  return {
    hash: bytesToBase64(new Uint8Array(derivedBits)),
    salt: bytesToBase64(salt),
    algorithm: 'PBKDF2-SHA256-120k',
  };
}

/**
 * Verify a candidate password against a stored PBKDF2-SHA256 hash & salt in constant time.
 */
export async function verifyPasswordLocally(
  password: string,
  storedHashB64: string,
  storedSaltB64: string
): Promise<boolean> {
  if (!storedHashB64 || !storedSaltB64) return false;
  try {
    const salt = base64ToBytes(storedSaltB64);
    const expected = base64ToBytes(storedHashB64);
    const baseKey = await window.crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );
    const derivedBits = await window.crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: salt as BufferSource,
        iterations: 120000,
        hash: 'SHA-256',
      },
      baseKey,
      256
    );
    return constantTimeEqual(new Uint8Array(derivedBits), expected);
  } catch {
    return false;
  }
}

export function generateLocalAccountId(prefix = 'acct'): string {
  if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
    return `${prefix}_${window.crypto.randomUUID()}`;
  }
  const bytes = new Uint8Array(12);
  window.crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${prefix}_${hex}`;
}

async function deriveAesKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt as BufferSource,
      iterations: 100000,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptTextWithPassphrase(
  plaintext: string,
  passphrase: string
): Promise<{ ciphertext: string; iv: string; salt: string }> {
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const encoded = new TextEncoder().encode(plaintext);

  const encryptedBuf = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    key,
    encoded
  );

  return {
    ciphertext: bytesToBase64(new Uint8Array(encryptedBuf)),
    iv: bytesToBase64(iv),
    salt: bytesToBase64(salt),
  };
}

export async function decryptTextWithPassphrase(
  ciphertext: string,
  ivB64: string,
  saltB64: string,
  passphrase: string
): Promise<string> {
  const salt = base64ToBytes(saltB64);
  const iv = base64ToBytes(ivB64);
  const data = base64ToBytes(ciphertext);
  const key = await deriveAesKey(passphrase, salt);

  const decryptedBuf = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    key,
    data as BufferSource
  );

  return new TextDecoder().decode(decryptedBuf);
}

export async function hashPinLocally(pin: string): Promise<string> {
  const data = new TextEncoder().encode(`sahyog-local-pin-v1:${pin}`);
  const digest = await window.crypto.subtle.digest('SHA-256', data);
  return bytesToBase64(new Uint8Array(digest));
}
