/*
 *   File : reducer.tsx
 *   Author URI : https://evoqins.com
 *   Description : reducers
 *   Integrations : null
 *   Version : v1.1
 */
import { AnyAction } from 'redux';

// initial states
const initialState = {
  USER_DATA: {},
  USER_TOKEN: null,
  SIGNUP_PROGRESS_DATA: {},
  NOMINEE_DATA: [],
  QUICK_DATA: {},
  GENERAL_DATA: {
    pep_details: [],
  },
  ORDER_FILTERS: {},
  FILTER_DATA: {
    data: {
      status: false,
      data: { date_range_id: null, from_date: null, product: [], to_date: null },
    },
  },
  NOTIFICATION_COUNT: null,
  FUND_FILTER_DATA: null,
  BASKET_NAV_INTENT: {
    navigate: false,
    basketId: null,
  },
};

// reducers
const Reducer = (state = initialState, action: AnyAction): typeof initialState => {
  switch (action.type) {
    case 'PROFILE_DATA': {
      return {
        ...state,
        USER_DATA: action.data,
      };
    }
    case 'SIGN_IN': {
      return {
        ...state,
        USER_TOKEN: action.payload,
      };
    }
    case 'SIGNUP_PROGRESS': {
      return {
        ...state,
        SIGNUP_PROGRESS_DATA: action.data,
      };
    }
    case 'SET_BASKET_NAV_INTENT': {
      return {
        ...state,
        BASKET_NAV_INTENT: {
          navigate: true,
          basketId: action.payload.basketId,
        },
      };
    }

    case 'CLEAR_BASKET_NAV_INTENT': {
      return {
        ...state,
        BASKET_NAV_INTENT: {
          navigate: false,
          basketId: null,
        },
      };
    }
    case 'GENERAL_DATA': {
      return {
        ...state,
        GENERAL_DATA: action.data,
      };
    }
    case 'ORDER_FILTERS': {
      return {
        ...state,
        ORDER_FILTERS: action.data,
      };
    }
    case 'NOMINEE_SELECTED': {
      return {
        ...state,
        NOMINEE_DATA: action.data,
      };
    }
    case 'QUICK_ACTION_DATA': {
      return {
        ...state,
        QUICK_DATA: action.data,
      };
    }
    case 'NOTIFICATION': {
      return {
        ...state,
        NOTIFICATION_COUNT: action.payload,
      };
    }
    case 'FILTER_DATA': {
      return {
        ...state,
        FILTER_DATA: {
          data: {
            status: action.status,
            data: action.data,
          },
        },
      };
    }
    case 'FUND_FILTER_DATA': {
      return {
        ...state,
        FUND_FILTER_DATA: action.data,
      };
    }
    default: {
      return state;
    }
  }
};

export default Reducer;
