// Keep HTTP details in one place so page components can focus on the UI.
export async function api(path, options = {}) {
  const response = await fetch("/api" + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || body.message || "Request failed");
  }

  return response.status === 204 ? null : response.json();
}
