export const JWT_STORAGE_KEY = 'token';

export interface JwtPayload {
  sub?: string;
  email?: string;
  name?: string;
  role?: string;
  exp?: number;
  iat?: number;
  [key: string]: unknown;
}

export function decodeJwt(token: string): JwtPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const bytes = Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
}

export function isJwtExpired(token: string): boolean {
  const payload = decodeJwt(token);
  if (!payload || typeof payload.exp !== 'number') {
    return false;
  }
  return Date.now() >= payload.exp * 1000;
}

export function saveToken(token: string): void {
  localStorage.setItem(JWT_STORAGE_KEY, token.trim());
}

export function removeToken(): void {
  localStorage.removeItem(JWT_STORAGE_KEY);
}

export function getToken(): string | null {
  const token = localStorage.getItem(JWT_STORAGE_KEY)?.trim();
  if (!token) return null;

  if (isJwtExpired(token)) {
    removeToken();
    return null;
  }

  return token;
}

export function hasValidToken(): boolean {
  return Boolean(getToken());
}
