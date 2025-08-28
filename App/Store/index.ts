/*
 *   File : index.tsx
 *   Author URI : https://evoqins.com
 *   Description : index file for store
 *   Integrations : redux, redux-saga
 *   Version : v1.1
 */

import { createStore, applyMiddleware } from 'redux';
const createSagaMiddleware = require('redux-saga').default;

// manual import
import rootReducer from './Reducers/index';
import { rootSaga } from './Sagas/index';

// Middleware: Redux Saga
const sagaMiddleware = createSagaMiddleware();
const middlewares = [sagaMiddleware];

// console.log('middleware::', sagaMiddleware);
// console.log('middlewares ::', middlewares);

// Redux: Store
const Store = createStore(rootReducer, applyMiddleware(...middlewares));
// console.log('Store ::', Store);

// Middleware: Redux Saga
sagaMiddleware.run(rootSaga);

// Exports
export { Store };
