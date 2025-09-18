import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import todosReducer from './todosSlice';
import rootSaga from './rootSaga';


const sagaMiddleware = createSagaMiddleware();


const store = configureStore({
reducer: {
todos: todosReducer,
},
middleware: (getDefaultMiddleware) =>
getDefaultMiddleware({ thunk: true }).concat(sagaMiddleware),
});


sagaMiddleware.run(rootSaga);


export default store;