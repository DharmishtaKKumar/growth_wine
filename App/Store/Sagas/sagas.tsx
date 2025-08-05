/*
 *   File : sagas.tsx
 *   Author URI : https://evoqins.com
 *   Description : sagas
 *   Integrations : redux-saga/effects
 *   Version : v1.1
 */
import { takeEvery, put } from 'redux-saga/effects';

// Add return type `: Generator` to each generator function

function* _user(data: any): Generator {
  try {
    yield put({
      type: 'PROFILE_DATA',
      payload: data.payload,
    });
  } catch (error) {
    console.log(error);
  }
}

function* _notificationStatus(data: any): Generator {
  try {
    yield put({
      type: 'NOTIFICATION',
      payload: data.payload,
    });
  } catch (error) {
    console.log(error);
  }
}

function* _nominee(data: any): Generator {
  try {
    yield put({
      type: 'NOMINEE_SELECTED',
      payload: data.payload,
    });
  } catch (error) {
    console.log(error);
  }
}

function* _quickaction(data: any): Generator {
  try {
    yield put({
      type: 'QUICK_ACTION_DATA',
      payload: data.payload,
    });
  } catch (error) {
    console.log(error);
  }
}

function* _fundListFilterData(data: any): Generator {
  try {
    yield put({
      type: 'FUND_FILTER_DATA',
      payload: data.payload,
    });
  } catch (error) {
    console.log(error);
  }
}

export function* watchUser(): Generator {
  yield takeEvery('USER_DATA', _user);
}

export function* watchNominee(): Generator {
  yield takeEvery('NOMINEE_DATA', _nominee);
}

export function* watchQuickAction(): Generator {
  yield takeEvery('QUICK_ACTION', _quickaction);
}

export function* watchNotifStatus(): Generator {
  yield takeEvery('NOTIFICATION_COUNT', _notificationStatus);
}

export function* watchListFilterData(): Generator {
  yield takeEvery('FUND_FILTER_DATA', _fundListFilterData);
}
