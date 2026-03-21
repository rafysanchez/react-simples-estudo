const API_BASE_URL = 'https://jsonplaceholder.typicode.com'
const AUTH_STORAGE_KEY = 'auth_session'

export const config = {
    API_BASE_URL,
    AUTH_STORAGE_KEY,
    REQUEST_TIMEOUT: 10000,
}

export const STORAGE_KEYS = {
    USER: 'auth_user',
    TOKEN: 'auth_token',
}
