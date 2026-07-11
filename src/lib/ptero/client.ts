const PANEL_URL = process.env.PTERO_PANEL_URL || "http://localhost";

interface PteroResponse<T> {
  object: string;
  attributes: T;
}

interface AccountAttributes {
  id: number;
  admin: boolean;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  language: string;
}

export interface PteroAccount {
  object: "user";
  attributes: AccountAttributes;
}

export async function validateClientKey(key: string): Promise<{ username: string; email: string } | null> {
  try {
    const res = await fetch(`${PANEL_URL}/api/client/account`, {
      headers: {
        Authorization: `Bearer ${key}`,
        Accept: "application/json",
      },
    });

    if (!res.ok) return null;

    const data: PteroAccount = await res.json();
    return {
      username: data.attributes.username,
      email: data.attributes.email,
    };
  } catch {
    return null;
  }
}

export async function callApplicationApi(path: string, options?: RequestInit) {
  const key = process.env.PTERO_APPLICATION_KEY;
  if (!key) throw new Error("PTERO_APPLICATION_KEY not configured");

  const res = await fetch(`${PANEL_URL}/api/application${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Application API error ${res.status}: ${body}`);
  }

  return res;
}

export async function callClientApi(path: string, apiKey: string, options?: RequestInit) {
  const res = await fetch(`${PANEL_URL}/api/client${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    if (res.status === 401) throw new Error("UNAUTHORIZED");
    const body = await res.text();
    throw new Error(`Client API error ${res.status}: ${body}`);
  }

  return res;
}

export function getEffectiveKey(sessionApiKey: string): string {
  return process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || sessionApiKey;
}
