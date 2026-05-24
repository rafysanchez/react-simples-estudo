import { config } from "../utils/constants";
import { storage } from "../utils/storage";
import { ApiResponse } from "../types";

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = config.API_BASE_URL;
  }

  private getHeaders(includeAuth: boolean = true): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (includeAuth) {
      const token = storage.getToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    return headers;
  }

  async simulateRequest<T>(
    handler: () => T,
    delay: number = config.REQUEST_TIMEOUT,
    failureMessage: string = "Não foi possível concluir a operação.",
  ): Promise<ApiResponse<T>> {
    await new Promise((resolve) => window.setTimeout(resolve, delay));

    try {
      return {
        success: true,
        data: handler(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : failureMessage,
      };
    }
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || `Erro ${response.status}`,
      };
    }

    return {
      success: true,
      data,
    };
  }

  async get<T>(
    endpoint: string,
    includeAuth: boolean = true,
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: "GET",
        headers: this.getHeaders(includeAuth),
      });

      return this.handleResponse<T>(response);
    } catch {
      return {
        success: false,
        error: "Erro de conexão. Tente novamente.",
      };
    }
  }

  async post<T>(
    endpoint: string,
    body: unknown,
    includeAuth: boolean = true,
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: "POST",
        headers: this.getHeaders(includeAuth),
        body: JSON.stringify(body),
      });

      return this.handleResponse<T>(response);
    } catch {
      return {
        success: false,
        error: "Erro de conexão. Tente novamente.",
      };
    }
  }
}

export const apiService = new ApiService();
