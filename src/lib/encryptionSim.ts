import type { SelfCheckPayload } from '../db/types';

export const PROTOTYPE_STORAGE_NOTICE =
  'Browser prototype: data is stored locally in IndexedDB. A production Android app would use platform-level encrypted storage.';

/**
 * Simulated at-rest obfuscation envelope for this browser prototype.
 * Production deployments would use hardware-backed keystore encryption (Android Keystore / SQLCipher).
 */
export function encodeLocalEnvelope(payload: SelfCheckPayload): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  const salt = 0x5a;
  const xored = bytes.map((b, i) => b ^ ((salt + i * 17) & 0xff));
  let binary = '';
  for (let i = 0; i < xored.length; i++) {
    binary += String.fromCharCode(xored[i]);
  }
  return `SAHYOG-LOCAL-SIM-V1:${btoa(binary)}`;
}

export function decodeLocalEnvelope(envelope: string): SelfCheckPayload | null {
  try {
    const raw = envelope.replace(/^SAHYOG-LOCAL-SIM-V1:/, '');
    const binary = atob(raw);
    const bytes = new Uint8Array(binary.length);
    const salt = 0x5a;
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i) ^ ((salt + i * 17) & 0xff);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json) as SelfCheckPayload;
  } catch {
    return null;
  }
}
