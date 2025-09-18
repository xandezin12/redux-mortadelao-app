// ---------------- src/TodoList.js ----------------
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, removeTodo, toggleTodo, fetchTodos } from './todosSlice';

const TodoList = () => {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const { list: todos, loading } = useSelector((state) => state.todos);

  const handleAddTodo = () => {
    if (input.trim()) {
      dispatch(addTodo(input.trim()));
      setInput('');
    }
  };

  const handleRemove = (id) => {
    dispatch(removeTodo(id));
  };

  const handleToggle = (id) => {
    dispatch(toggleTodo(id));
  };

  return (
    <div style={{ padding: 20, maxWidth: 720, margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Lista de Tarefas</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite uma nova tarefa"
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={handleAddTodo} style={{ padding: '8px 12px' }}>Adicionar Tarefa</button>
        <button onClick={() => dispatch(fetchTodos())} style={{ padding: '8px 12px' }}>Carregar Tarefas</button>
      </div>

      {loading ? (
        <div>Carregando...</div>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} style={{ marginBottom: 8 }}>
              <input
                type="checkbox"
                checked={!!todo.completed}
                onChange={() => handleToggle(todo.id)}
                style={{ marginRight: 8 }}
              />
              <strong style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.title}</strong>
              <button onClick={() => handleRemove(todo.id)} style={{ marginLeft: 12 }}>Remover</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
