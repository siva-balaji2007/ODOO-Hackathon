// API Gateway Client with JWT token support and mock fallback fallback mode
const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL || "/api";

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

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: "API Request Failed" }));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    // If backend microservice is offline, throw error so API services can handle mock fallback
    throw err;
  }
}
