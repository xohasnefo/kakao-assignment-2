// src/components/TodoInput.jsx
import { useState } from 'react';

export default function TodoInput({ onAdd, currentDate }) {
  const [inputText, setInputText] = useState('');

  const handleAdd = () => {
    if (inputText.trim() === '') {
      alert('할 일을 입력해주세요!');
      return;
    }
    onAdd(inputText); // 부모(App.jsx)에게 텍스트만 전달
    setInputText(''); // 입력창 초기화
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={`${currentDate}에 할 일 추가`}
        style={{ padding: '5px', marginRight: '5px', width: '250px' }}
      />
      <button onClick={handleAdd}>추가</button>
    </div>
  );
}