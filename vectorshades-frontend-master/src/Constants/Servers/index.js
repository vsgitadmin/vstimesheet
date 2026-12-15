// The API URL comes only from the environment (.env.local locally, the host's
// env settings in production) - there is no hardcoded localhost/production
// fallback. Next.js inlines NEXT_PUBLIC_* values at build time, so restart
// `npm run dev` / rebuild after changing them.
// Note: process.env.NEXT_PUBLIC_* must be written out literally for Next.js to
// inline it; do not read it through a dynamic key.
const rawBackendUrl = String(
  process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_AXIOS_BASEURL || ""
).trim();

if (!rawBackendUrl) {
  throw new Error(
    "Missing NEXT_PUBLIC_BACKEND_URL. Set it in vectorshades-frontend-master/.env.local (or the deployment's environment variables)."
  );
}

export const BACKEND_URL = rawBackendUrl;

/**
 * Origin-only URL for Socket.IO. If BACKEND_URL includes a REST path (e.g.
 * https://host/server), socket.io-client would treat that path as a namespace,
 * while this server only listens on the default namespace "/".
 * Optional override: NEXT_PUBLIC_SOCKET_ORIGIN.
 */
export function getSocketIoServerUrl() {
  if (process.env.NEXT_PUBLIC_SOCKET_ORIGIN) {
    return String(process.env.NEXT_PUBLIC_SOCKET_ORIGIN).replace(/\/$/, "");
  }
  try {
    const withProto = /^https?:\/\//i.test(BACKEND_URL) ? BACKEND_URL : `https://${BACKEND_URL}`;
    return new URL(withProto).origin;
  } catch {
    return BACKEND_URL.replace(/\/$/, "");
  }
}
