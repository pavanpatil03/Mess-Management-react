const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    let message = "Request failed";
    try {
      const body = await response.json();
      message = body.message || body.error || message;
    } catch {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function fetchMembers(search = "") {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return request(`/members${query}`);
}

export function createMember(member) {
  return request("/members", { method: "POST", body: JSON.stringify(member) });
}

export function updateMember(memberId, member) {
  return request(`/members/${memberId}`, {
    method: "PUT",
    body: JSON.stringify(member),
  });
}

export function updateAttendance(memberId, payload) {
  return request(`/members/${memberId}/attendance`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteMember(memberId) {
  return request(`/members/${memberId}`, { method: "DELETE" });
}

export function fetchSettings() {
  return request("/settings");
}

export function saveSettings(payload) {
  return request("/settings", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}
