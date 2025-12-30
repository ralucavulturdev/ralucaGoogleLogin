'use client';

import { useEffect, useState } from 'react';

type TopBarProps = {
  userName: string;
};

export const TopBar = ({ userName }: TopBarProps) => {
  const [dateTime, setDateTime] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const localDate = dateTime.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const localTime = dateTime.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div className='fixed top-0 left-0 right-0 bg-white shadow-sm py-3 px-6 flex justify-between items-center text-gray-600'>
      <span className='text-gray-800'>
        Hello {userName} 👋 How are you today?
      </span>
      <div className='flex gap-4'>
        <span>📅 {localDate}</span>
        <span>🕐 {localTime}</span>
      </div>
    </div>
  );
};
