// src/components/TodoItem.jsx
import { useState } from 'react';

export default function TodoItem({ todo, toggleComplete, handleDelete, saveEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editInput, setEditInput] = useState(todo.text);

  const handleSave = () => {
    if (editInput.trim() === '') {
      alert('수정할 내용을 입력해주세요!');
      return;
    }
    saveEdit(todo.id, editInput);
    setIsEditing(false); // 저장 후 수정 모드 종료
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditInput(todo.text); // 취소 시 원래 텍스트로 복구
  };

  return (
    <li style={{ margin: '10px 0', display: 'flex', gap: '5px', alignItems: 'center' }}>
      {isEditing ? (
        <>
          <input 
            type="text" 
            value={editInput} 
            onChange={(e) => setEditInput(e.target.value)} 
            onKeyDown={handleKeyDown} 
            style={{ flex: 1 }} 
          />
          <button onClick={handleSave}>저장</button>
          <button onClick={handleCancel}>취소</button>
        </>
      ) : (
        <>
          <span style={{ flex: 1, textDecoration: todo.isCompleted ? 'line-through' : 'none', color: todo.isCompleted ? 'gray' : 'black' }}>
            {todo.text}
          </span>
          {todo.isCompleted ? (
            <button onClick={() => toggleComplete(todo.id)}>되돌리기</button>
          ) : (
            <button onClick={() => toggleComplete(todo.id)}>완료</button>
          )}
          <button onClick={() => setIsEditing(true)}>수정</button>
          <button onClick={() => handleDelete(todo.id)}>삭제</button>
        </>
      )}
    </li>
  );
}