export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getTodayDate = (): string => {
  return formatDate(new Date());
};

export const getLast7Days = (): string[] => {
  const dates: string[] = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(formatDate(date));
  }
  
  return dates;
};

export const getDayName = (dateString: string): string => {
  const date = new Date(dateString + 'T00:00:00');
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  return days[date.getDay()];
};

export const getDayNumber = (dateString: string): string => {
  const date = new Date(dateString + 'T00:00:00');
  return String(date.getDate());
};

export const calculateStreak = (completedDates: string[]): number => {
  if (completedDates.length === 0) return 0;
  
  const today = getTodayDate();
  const completedSet = new Set(completedDates);
  
  // Si no está completado hoy, no hay racha
  if (!completedSet.has(today)) return 0;
  
  let streak = 1; // Hoy está completado
  let currentDate = new Date(today + 'T00:00:00');
  
  // Ir hacia atrás día por día
  while (true) {
    currentDate.setDate(currentDate.getDate() - 1);
    const dateStr = formatDate(currentDate);
    
    if (completedSet.has(dateStr)) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};
