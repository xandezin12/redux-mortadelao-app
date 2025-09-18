import { takeEvery } from 'redux-saga/effects';


function* handleAddTodo(action) {
// efeito colateral simples: log
// observação: side-effects que chamam APIs assíncronas deveriam usar call/put
console.log(`Saga: tarefa adicionada -> \"${action.payload}\" (id automático)`);
}


export default function* rootSaga() {
// o slice cria action type 'todos/addTodo'
yield takeEvery('todos/addTodo', handleAddTodo);
}