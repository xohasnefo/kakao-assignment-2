// src/components/TodoList.jsx
import TodoItem from './TodoItem';

export default function TodoList({ todos, toggleComplete, handleDelete, saveEdit }) {
  if (todos.length === 0) {
    return <p style={{ color: 'gray', textAlign: 'center' }}>이 날짜에는 할 일이 없습니다.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          toggleComplete={toggleComplete} 
          handleDelete={handleDelete} 
          saveEdit={saveEdit} 
        />
      ))}
    </ul>
  );
}