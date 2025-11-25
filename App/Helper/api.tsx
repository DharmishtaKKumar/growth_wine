// import React from 'react';
import { Service } from '../Service';
import { Store } from '../Store';

// Types
interface ApiResponse<T = any> {
  status_code: number;
  data?: T;
  message?: string;
  [key: string]: any;
}

// Input types
export interface GoalDetailParams {
  goalId: string;
  [key: string]: unknown;
}

// Function API - Get goal detail
export async function _getGoalDetail(data: GoalDetailParams): Promise<ApiResponse> {
  try {
    const get = false;
    const api = 'goal/get';
    const token = null;
    const params = data;
    const response: ApiResponse = await Service(get, api, params, token);

    if (response.status_code === 200) {
      // console.log(api, '::=>', JSON.stringify(response), JSON.stringify(params));
    }

    return response;
  } catch (err) {
    console.log('Something went wrong while fetching data.', err);
    return { status_code: 500, message: 'error' };
  }
}

// Function API - Get KYC signup progress
export async function _getKYCStatus(): Promise<ApiResponse> {
  try {
    const get = true;
    const api = 'profile/signup-progress';
    const token = null;
    const params = null;

    const response: ApiResponse = await Service(get, api, params, token);
    if (response.status_code === 200) {
      Store.dispatch({ type: 'SIGNUP_PROGRESS', data: response.data });
      // console.log('SIGNUP_PROGRESS ::=>', JSON.stringify(response));
    }
    return response;
  } catch (err) {
    console.log('Something went wrong while fetching data.', err);
    return { status_code: 500, message: 'error' };
  }
}

// API Function - get profile data
export async function _getProfile(refresh_token: string): Promise<ApiResponse> {
  try {
    const get = true;
    const api = 'profile/get';
    const token = refresh_token;
    const params = null;

    const response: ApiResponse = await Service(get, api, params, token);
    console.log(api, 'response ::=>', JSON.stringify(response.data));

    if (response.status_code === 200) {
      Store.dispatch({ type: 'PROFILE_DATA', data: response.data });
    }

    return response;
  } catch (err) {
    console.log('Something went wrong while fetching data.', err);
    return { status_code: 500, message: 'error' };
  }
}

// Function API - Get general data progress
export async function _getGeneralData(): Promise<ApiResponse> {
  try {
    const get = true;
    const api = 'general/get';
    const token = null;
    const params = null;

    const response: ApiResponse = await Service(get, api, params, token);
    if (response.status_code === 200) {
      Store.dispatch({ type: 'GENERAL_DATA', data: response?.data });
      // console.log('GENERAL_DATA ::=>', JSON.stringify(response));
    }
    return response;
  } catch (err) {
    console.log('Something went wrong while fetching data.', err);
    return { status_code: 500, message: 'error' };
  }
}

export async function _getOrderFilter(): Promise<ApiResponse> {
  try {
    const get = true;
    const api = 'order/filter-data';
    const token = null;
    const params = null;

    const response: ApiResponse = await Service(get, api, params, token);
    if (response.status_code === 200) {
      Store.dispatch({ type: 'ORDER_FILTERS', data: response?.data });
      console.log('ORDER_FILTERS ::=>', JSON.stringify(response?.data));
    }
    return response;
  } catch (err) {
    console.log('Something went wrong while fetching data.', err);
    return { status_code: 500, message: 'error' };
  }
}

// Function - get otp based on type
export async function _getOTP(data: Record<string, unknown>): Promise<ApiResponse> {
  try {
    const get = false;
    const api = 'consent/generate-2fa';
    const token = null;
    const params = data;

    const response: ApiResponse = await Service(get, api, params, token);
    // console.log(api, 'response ::=>', JSON.stringify(response), params);

    return response;
  } catch (err) {
    console.log('Something went wrong.', err);
    return { status_code: 500, message: 'error' };
  }
}

//API Function - to get notification count
// export async function _getNotificationCount() {
//   return new Promise(async (resolve, reject) => {
//     let get = true;
//     let api = 'notification/count';
//     let params = null;

//     try {
//       let response = await Service(get, api, params);
//       console.log(api, 'response ::=>', JSON.stringify(response));
//       if (response.status_code == 200) {
//         let count = response.data.notification_count;
//         resolve({ count: count, status: 'true' });
//         Store.dispatch({ type: 'NOTIFICATION', payload: count });
//       } else {
//         resolve({
//           status: 'error',
//         });
//       }
//     } catch (err) {
//       console.log('Something went wrong while fetching data. ', err);
//       resolve({ status: 'error' });
//     }
//   });
// }
