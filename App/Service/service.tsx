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
export const attachInterceptor = (signOutFn: () => void): void => {
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;
      const url: string = error?.config?.url ?? '';
      const isAuthEndpoint = /(^|\/)auth\//.test(url);
      if (status === 401 && !isAuthEndpoint && typeof signOutFn === 'function') {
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
  console.log('Store :::', Store);
  console.log('auth_token :::=====>', Store.getState().Reducer.USER_TOKEN);

  const API_URL = Config.API_URL_AUTH + api;
  console.log('api url:::', API_URL);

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
