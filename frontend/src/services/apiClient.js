// Centralized API Gateway Client with JWT authentication and resilient error handling
const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL || "/api";

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export async function apiClient(endpoint, { body, headers: customHeaders, method = "GET", ...customConfig } = {}) {
  const token = localStorage.getItem("dayflow_jwt");
  
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders,
  };

  const config = {
    method,
    headers,
    ...customConfig,
  };

  if (body !== undefined) {
    config.body = typeof body === "string" ? body : JSON.stringify(body);
  }

  const url = endpoint.startsWith("http") ? endpoint : `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : "/" + endpoint}`;

  try {
    const response = await fetch(url, config);

    // Handle 401 Unauthorized globally
    if (response.status === 401) {
      // If token expired or invalid, handle cleanup if not on auth endpoints
      if (!endpoint.includes("/auth/login") && !endpoint.includes("/auth/register")) {
        console.warn("Session expired or unauthorized request. Clearing auth state.");
      }
    }

    const contentType = response.headers.get("content-type");
    let responseData = null;

    if (contentType && contentType.includes("application/json")) {
      responseData = await response.json().catch(() => null);
    } else {
      const text = await response.text().catch(() => "");
      responseData = text ? { message: text } : null;
    }

    if (!response.ok) {
      const errorMsg = responseData?.message || responseData?.error || `Request failed with HTTP ${response.status}`;
      throw new ApiError(errorMsg, response.status, responseData);
    }

    return responseData;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(err.message || "Network connection failed. Microservice might be offline.", 0, null);
  }
}
