const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const config = {
  API_BASE_URL,
  REQUEST_TIMEOUT: 1000,
  SESSION_DURATION_MS: 1000 * 60 * 15,
  APP_VERSION: "2.0.0-enterprise",
  COMPANY_NAME: "Northstar Systems",
};

export const STORAGE_KEYS = {
  SESSION: "auth_session",
};
