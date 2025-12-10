const API_BASE = "/api";

export const authFetch = async (url, options = {}) => {
  options.credentials = "include";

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


  if (response.status === 401 && !url.includes("/auth/refresh")) {
    const refreshResponse = await fetch(`${API_BASE}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });

    if (!refreshResponse.ok) {
  
      window.location.href = "/";
      return;
    }


    response = await fetch(`${API_BASE}${url}`, options);

  
    if (response.status === 401) {
      window.location.href = "/";
      return;
    }
  }

  return response;
};
