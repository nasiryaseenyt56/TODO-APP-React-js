import React from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="app-container">
      <h1>Todo App</h1>
      <TodoInput />
      <TodoList />
    </div>
  );
}

export default App;
