/*
 *   File : service.js
 *   Description : Global function for API
 *   Author URI : https://evoqins.com
 *   Integrations : axios
 *   Version : v1.1
 */
import axios, { AxiosResponse } from 'axios';
import Config from 'react-native-config';
import { Store } from '../Store';

const axiosInstance = axios.create();

/**
 * Attaches an interceptor to handle 401 Unauthorized errors globally.
 * @param signOutFn - Function to be called on 401 response
 */
// Auth endpoints that legitimately return 401 as a domain response (bad PIN,
// expired refresh token at login). Auto-signOut on these would kick the user
// out of the unlock screen instead of letting them retry.
const AUTH_401_DOMAIN_PATHS = [
  'auth/verify-pin',
  'auth/biometric-login',
  'auth/validate-refresh-token',
];

export const attachInterceptor = (signOutFn: () => void): void => {
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;
      const url: string = error?.config?.url ?? '';
      const isAuthDomain401 = AUTH_401_DOMAIN_PATHS.some((p) => url.endsWith(p));
      if (status === 401 && !isAuthDomain401 && typeof signOutFn === 'function') {
        signOutFn();
      }
      return Promise.reject(error);
    },
  );
};

type ErrorResponse = {
  status: string;
  message: string;
  data: null | unknown;
};

const Service = async (
  isGet: boolean,
  api: string,
  params: any = {},
  auth_token: string | null = null,
): Promise<any> => {
  if (!auth_token) {
    auth_token = Store.getState().Reducer.USER_TOKEN;
  }

  const API_URL = Config.API_URL_AUTH + api;

  // Never send `Authorization: Bearer null` — backend treats it as a token-decode
  // failure and the response interceptor would then sign the user out, wiping
  // @REFRESH_TOKEN from EncryptedStorage. Omit the header instead; protected
  // endpoints will return 401 cleanly without the destructive side-effect.
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (auth_token) {
    headers.Authorization = `Bearer ${auth_token}`;
  }

  try {
    let response: AxiosResponse;

    if (isGet) {
      response = await axiosInstance.get(API_URL, { headers });
    } else {
      response = await axiosInstance.post(API_URL, params, { headers });
    }

    return response.data;
  } catch (error: any) {
    const status = error?.response?.status;

    const errorMap: Record<number, ErrorResponse> = {
      400: error?.response?.data,
      401: error?.response?.data,
      422: error?.response?.data,
      500: {
        status: 'error',
        message: 'Something went wrong',
        data: null,
      },
      504: {
        status: 'error',
        message:
          'We are facing issues with our third-party service providers. Please try again later.',
        data: null,
      },
    };

    return (
      errorMap[status] || {
        status: 'error',
        message: 'Unable to connect with server now. Please try later or contact our support team.',
        data: null,
      }
    );
  }
};

export default Service;
