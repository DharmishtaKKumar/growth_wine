/*
 *   File : index.tsx
 *   Author URI : https://evoqins.com
 *   Description : index file for sagas
 *   Integrations : redux-saga/effects
 *   Version : v1.1
 */

import { all, fork } from 'redux-saga/effects';
import { watchUser } from './sagas';

// manual imports

// combining all sagas to rootSaga
export function* rootSaga(): Generator {
  yield all([fork(watchUser)]);
}
