// src/components/WeeklyCalendar.jsx
export default function WeeklyCalendar({
  todos,
  currentDate,
  setCurrentDate,
  weekStartDate,
  setWeekStartDate,
  todayString,
}) {
  // 날짜 포맷 헬퍼 함수
  const getFormattedDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const moveWeek = (weeks) => {
    const date = new Date(weekStartDate);
    date.setDate(date.getDate() + weeks * 7);
    setWeekStartDate(getFormattedDate(date));
  };

  const weekDates = [];
  const daysOfWeek = ['일', '월', '화', '수', '목', '금', '토'];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStartDate);
    d.setDate(d.getDate() + i);
    weekDates.push(getFormattedDate(d));
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '8px' }}>
      <button onClick={() => moveWeek(-1)}>◀ 이전 주</button>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        {weekDates.map((dateStr, index) => {
          const todoCount = todos.filter((t) => t.date === dateStr).length;
          const isToday = dateStr === todayString;
          const isSelected = dateStr === currentDate;

          return (
            <div 
              key={dateStr}
              onClick={() => setCurrentDate(dateStr)}
              style={{ 
                display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer',
                padding: '10px', borderRadius: '8px', minWidth: '40px',
                backgroundColor: isSelected ? '#007bff' : 'transparent',
                color: isSelected ? 'white' : 'black',
                border: isToday ? '2px solid #007bff' : '2px solid transparent',
              }}
            >
              <span style={{ fontSize: '0.8rem', fontWeight: isToday ? 'bold' : 'normal' }}>
                {daysOfWeek[index]}
              </span>
              <span style={{ fontWeight: 'bold', marginTop: '5px' }}>
                {dateStr.split('-')[2]}
              </span>
              <span style={{ fontSize: '0.7rem', marginTop: '5px', color: isSelected ? '#e0e0e0' : 'gray' }}>
                {todoCount > 0 ? `${todoCount}개` : '-'}
              </span>
            </div>
          );
        })}
      </div>

      <button onClick={() => moveWeek(1)}>다음 주 ▶</button>
    </div>
  );
}