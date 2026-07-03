export type ApiSuccess<T> = { ok: true; data: T };
export type ApiFailure = { ok: false; error: { code: string; message: string } };
export type ApiEnvelope<T> = ApiSuccess<T> | ApiFailure;

export type ServiceResult<T> = {
  status: number;
  body: ApiEnvelope<T>;
  headers?: HeadersInit;
};

export function success<T>(status: number, data: T, headers?: HeadersInit): ServiceResult<T> {
  return { status, body: { ok: true, data }, headers };
}

export function failure(status: number, code: string, message: string): ServiceResult<never> {
  return { status, body: { ok: false, error: { code, message } } };
}

export function jsonResponse<T>(result: ServiceResult<T>): Response {
  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...(result.headers ?? {})
    }
  });
}

export function readCookie(request: Request, name: string): string | null {
  const cookie = request.headers.get("cookie");
  if (!cookie) {
    return null;
  }

  for (const part of cookie.split(";")) {
    const [rawKey, ...rawValue] = part.trim().split("=");
    if (rawKey === name) {
      return decodeURIComponent(rawValue.join("="));
    }
  }

  return null;
}

export function sessionCookie(token: string, expiresAt: string): string {
  return [
    `fs_session=${encodeURIComponent(token)}`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    `Expires=${new Date(expiresAt).toUTCString()}`
  ].join("; ");
}

export function clearSessionCookie(): string {
  return "fs_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0";
}
