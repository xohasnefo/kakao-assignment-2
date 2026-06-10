// src/App.jsx
import { useState, useEffect } from 'react';
import WeeklyCalendar from './components/WeeklyCalendar';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

const getFormattedDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getStartOfWeek = (date) => {
  const newDate = new Date(date);
  const day = newDate.getDay(); 
  newDate.setDate(newDate.getDate() - day);
  return getFormattedDate(newDate);
};

function App() {
  const todayString = getFormattedDate(new Date());

  // 전역 상태 관리
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  }); 

  const [currentDate, setCurrentDate] = useState(() => {
    return localStorage.getItem('currentDate') || todayString;
  });

  const [weekStartDate, setWeekStartDate] = useState(() => {
    return localStorage.getItem('weekStartDate') || getStartOfWeek(new Date());
  });
  
  const [filter, setFilter] = useState('all');

  // 로컬 스토리지 동기화
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('currentDate', currentDate);
    localStorage.setItem('weekStartDate', weekStartDate);
  }, [currentDate, weekStartDate]);

  // CRUD 로직
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(), 
      text,
      isCompleted: false, 
      date: currentDate, 
    };
    setTodos([...todos, newTodo]);
  };

  const saveEdit = (id, newText) => {
    setTodos(todos.map((todo) => todo.id === id ? { ...todo, text: newText } : todo));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map((todo) => todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo));
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // 데이터 필터링
  const dateFilteredTodos = todos.filter((todo) => todo.date === currentDate);
  const finalTodos = dateFilteredTodos.filter((todo) => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Todo List</h1>

      <WeeklyCalendar 
        todos={todos}
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
        weekStartDate={weekStartDate}
        setWeekStartDate={setWeekStartDate}
        todayString={todayString}
      />

      <TodoInput onAdd={handleAddTodo} currentDate={currentDate} />

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => setFilter('all')} style={{ fontWeight: filter === 'all' ? 'bold' : 'normal', backgroundColor: filter === 'all' ? '#ddd' : '#f5f5f5' }}>전체</button>
        <button onClick={() => setFilter('active')} style={{ fontWeight: filter === 'active' ? 'bold' : 'normal', backgroundColor: filter === 'active' ? '#ddd' : '#f5f5f5' }}>진행 중</button>
        <button onClick={() => setFilter('completed')} style={{ fontWeight: filter === 'completed' ? 'bold' : 'normal', backgroundColor: filter === 'completed' ? '#ddd' : '#f5f5f5' }}>완료</button>
      </div>

      <TodoList 
        todos={finalTodos} 
        toggleComplete={toggleComplete} 
        handleDelete={handleDelete} 
        saveEdit={saveEdit} 
      />
    </div>
  );
}

export default App;