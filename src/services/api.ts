import axios, { AxiosInstance } from "axios";

const PRIMARY_SUBMIT_PATH = "/v1/demo/public/submit";
const ALTERNATIVE_SUBMIT_PATH = "/v1/demo-requests/public/submit";

/**
 * Safely normalize an API base URL from Vite environment variables.
 * Never throws when env vars are missing, empty, quoted, or formatted without a scheme.
 */
export function normalizeApiBaseUrl(rawUrl?: string): string {
  if (typeof rawUrl !== "string") return "";

  // Trim whitespace and accidental wrapping quotes from .env values
  let normalized = rawUrl.trim().replace(/^['"]+|['"]+$/g, "").trim();
  if (!normalized) return "";

  // Fix accidental "host/port" formatting (e.g. "192.168.1.10/3010" -> "192.168.1.10:3010")
  normalized = normalized.replace(
    /(\d+\.\d+\.\d+\.\d+)\/(\d{2,5})($|\/.*)/,
    "$1:$2$3"
  );

  // Add protocol if missing (http for local/private hosts, https for public domains)
  if (!/^https?:\/\//i.test(normalized)) {
    const isLocalHost =
      /^(localhost|127\.0\.0\.1|0\.0\.0\.0|192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)/i.test(
        normalized
      );
    normalized = `${isLocalHost ? "http" : "https"}://${normalized}`;
  }

  // Remove trailing slashes
  normalized = normalized.replace(/\/+$/, "");

  // Avoid duplicate "/v1/v1" if the configured base URL already ends with "/v1"
  normalized = normalized.replace(/\/v1$/i, "");

  return normalized;
}

/**
 * Resolve the API base URL dynamically from Vite env vars (`VITE_API_BASE_URL` or `VITE_API_URL`).
 */
export function getApiBaseUrl(): string {
  const raw =
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    "";
  return normalizeApiBaseUrl(raw);
}

export const API_BASE_URL = getApiBaseUrl();

/**
 * Configured Axios instance driven by `.env` (`VITE_API_BASE_URL` / `VITE_API_URL`).
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL || undefined,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface DemoRequestBody {
  fullName: string;
  contactNumber: string;
  workEmail: string;
  instituteName: string;
  numberOfStudents?: number;
  numberOfEmployees?: number;
  instituteAddress?: string;
}

export interface DemoResponseData {
  id?: string;
  fullName?: string;
  contactNumber?: string;
  workEmail?: string;
  instituteName?: string;
  numberOfStudents?: number;
  numberOfEmployees?: number;
  instituteAddress?: string;
  status?: string;
  recordStatus?: number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface DemoApiResponse {
  errCode: number;
  errMsg: string;
  data?: DemoResponseData;
}

const isValidDemoApiResponse = (payload: unknown): payload is DemoApiResponse => {
  return (
    Boolean(payload) &&
    typeof payload === "object" &&
    "errCode" in (payload as Record<string, unknown>)
  );
};

/**
 * Submit demo request using the configured `.env` base URL,
 * with fallback between primary and alternative endpoints and safe error handling
 * if the env URL is missing or points to a full submit endpoint.
 */
export async function submitDemoRequest(
  payload: DemoRequestBody
): Promise<DemoApiResponse> {
  const body: DemoRequestBody = {
    fullName: payload.fullName.trim(),
    contactNumber: payload.contactNumber.trim(),
    workEmail: payload.workEmail.trim(),
    instituteName: payload.instituteName.trim(),
  };

  if (
    typeof payload.numberOfStudents === "number" &&
    !isNaN(payload.numberOfStudents)
  ) {
    body.numberOfStudents = payload.numberOfStudents;
  }
  if (
    typeof payload.numberOfEmployees === "number" &&
    !isNaN(payload.numberOfEmployees)
  ) {
    body.numberOfEmployees = payload.numberOfEmployees;
  }
  if (payload.instituteAddress && payload.instituteAddress.trim()) {
    body.instituteAddress = payload.instituteAddress.trim();
  }

  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    return {
      errCode: 1,
      errMsg:
        "API base URL is not configured. Set VITE_API_BASE_URL in your environment.",
    };
  }

  // If the env URL already points directly to a full /submit endpoint, post directly to it
  const isFullSubmitUrl = /\/submit$/i.test(baseUrl);
  const client = axios.create({
    baseURL: isFullSubmitUrl ? undefined : baseUrl,
    timeout: 15000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const primaryEndpoint = isFullSubmitUrl ? baseUrl : PRIMARY_SUBMIT_PATH;

  try {
    const res = await client.post<DemoApiResponse>(primaryEndpoint, body);
    if (!isValidDemoApiResponse(res.data)) {
      return {
        errCode: 1,
        errMsg:
          "Unexpected response from demo API. Please verify VITE_API_BASE_URL.",
      };
    }
    return res.data;
  } catch (err: unknown) {
    // If primary route returned 404 on a base URL, try alternative endpoint
    if (
      !isFullSubmitUrl &&
      axios.isAxiosError(err) &&
      err.response?.status === 404
    ) {
      try {
        const altRes = await client.post<DemoApiResponse>(
          ALTERNATIVE_SUBMIT_PATH,
          body
        );
        if (!isValidDemoApiResponse(altRes.data)) {
          return {
            errCode: 1,
            errMsg:
              "Unexpected response from demo API. Please verify VITE_API_BASE_URL.",
          };
        }
        return altRes.data;
      } catch (altErr: unknown) {
        if (
          axios.isAxiosError(altErr) &&
          isValidDemoApiResponse(altErr.response?.data)
        ) {
          return altErr.response.data;
        }
        throw altErr;
      }
    }

    if (axios.isAxiosError(err) && isValidDemoApiResponse(err.response?.data)) {
      return err.response.data;
    }

    throw err;
  }
}
