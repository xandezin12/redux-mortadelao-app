import { createSlice } from '@reduxjs/toolkit';


const todosSlice = createSlice({
name: 'todos',
initialState: {
list: [],
loading: false,
},
reducers: {
addTodo: (state, action) => {
state.list.push({ id: Date.now(), title: action.payload, completed: false });
},
removeTodo: (state, action) => {
state.list = state.list.filter((t) => t.id !== action.payload);
},
setTodos: (state, action) => {
state.list = action.payload;
},
setLoading: (state, action) => {
state.loading = action.payload;
},
toggleTodo: (state, action) => {
const todo = state.list.find((t) => t.id === action.payload);
if (todo) todo.completed = !todo.completed;
},
},
});


export const { addTodo, removeTodo, setTodos, setLoading, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;


// Thunk para simular carregamento de uma API
export const fetchTodos = () => (dispatch) => {
dispatch(setLoading(true));


// Simula requisição assíncrona
setTimeout(() => {
const simulatedData = [
{ id: Date.now() + 1, title: 'Comprar material escolar', completed: false },
{ id: Date.now() + 2, title: 'Revisar prova de matemática', completed: true },
{ id: Date.now() + 3, title: 'Enviar relatório', completed: false },
];


dispatch(setTodos(simulatedData));
dispatch(setLoading(false));
}, 1500);
};