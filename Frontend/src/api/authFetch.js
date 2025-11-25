const API_BASE = "/api"; // Use relative path for Vite proxy

export const authFetch = async (url, options = {}) => {
  options.credentials = "include"; // për cookie
  const defaultHeaders = {
    Accept: "application/json",
  };

  if (!(options.body instanceof FormData)) {
    defaultHeaders["Content-Type"] = "application/json";
  }

  options.headers = {
    ...defaultHeaders,
    ...(options.headers || {}),
  };

  let response = await fetch(`${API_BASE}${url}`, options);

  // Nëse access token ka skaduar, API do kthejë 401
  if (response.status === 401 && !url.includes("/auth/refresh")) {
    // Thirr refresh token
    const refreshResponse = await fetch(`${API_BASE}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });

    if (!refreshResponse.ok) {
      // Nëse nuk mund të rifreskohet, ridrejto në login
      window.location.href = "/";
      return;
    }

    // Token i ri vendoset në cookie nga backend
    // Provoni kërkesën origjinale përsëri
    response = await fetch(`${API_BASE}${url}`, options);
  }

  return response;
};
