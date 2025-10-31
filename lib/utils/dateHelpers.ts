/**
 * Format a date string to a readable format
 */
export function formatDate(dateString: string, format: 'short' | 'long' | 'full' = 'long'): string {
  // Use UTC parsing to prevent off-by-one day errors
  const date = new Date(dateString + 'T00:00:00-00:00'); 
  
  switch (format) {
    case 'short':
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
      });
    case 'long':
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      });
    case 'full':
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      });
    default:
      return date.toLocaleDateString('en-US', { timeZone: 'UTC' });
  }
}

/**
 * Format time string (e.g., "09:00 AM")
 */
export function formatTime(timeString: string): string {
  return timeString;
}

/**
 * Check if a date is in the past
 */
export function isPastDate(dateString: string): boolean {
  const date = new Date(dateString + 'T00:00:00-00:00');
  
  // Get today's date in UTC
  const today = new Date();
  const todayISO = today.toISOString().split('T')[0];
  const todayDate = new Date(todayISO + 'T00:00:00-00:00');

  return date < todayDate;
}

/**
 * Check if a date is today
 */
export function isToday(dateString: string): boolean {
  const date = new Date(dateString + 'T00:00:00-00:00');
  
  // Get today's date in UTC
  const today = new Date();
  const todayISO = today.toISOString().split('T')[0];
  const todayDate = new Date(todayISO + 'T00:00:00-00:00');

  return date.getTime() === todayDate.getTime();
}

/**
 * Get date range string (e.g., "Nov 5 - Nov 10")
 */
export function getDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate + 'T00:00:00-00:00');
  const end = new Date(endDate + 'T00:00:00-00:00');
  
  const startFormatted = start.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  
  const endFormatted = end.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  
  return `${startFormatted} - ${endFormatted}`;
}

/**
 * Get days between two dates
 */
export function getDaysBetween(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

/**
 * Get relative time (e.g., "in 2 days", "tomorrow")
 */
export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00-00:00');
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0); // Use UTC
  
  const tomorrow = new Date(today);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    
  if (isToday(dateString)) {
    return 'Today';
  } else if (date.getTime() === tomorrow.getTime()) {
    return 'Tomorrow';
  } else {
    const days = getDaysBetween(today.toISOString(), dateString);
    if (days <= 7) {
      return `in ${days} days`;
    } else if (days <= 30) {
      const weeks = Math.floor(days / 7);
      return `in ${weeks} week${weeks > 1 ? 's' : ''}`;
    } else {
      const months = Math.floor(days / 30);
      return `in ${months} month${months > 1 ? 's' : ''}`;
    }
  }
}

/**
 * Convert 24-hour time to 12-hour format
 */
export function convertTo12Hour(time24: string): string {
  const [hours, minutes] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
}

/**
 * Convert 12-hour time to 24-hour format
 */
export function convertTo24Hour(time12: string): string {
  const [time, period] = time12.split(' ');
  // --- FIX: This must be 'let' to allow reassignment ---
  let [hours, minutes] = time.split(':').map(Number); 
  
  if (period === 'PM' && hours !== 12) {
    hours += 12;
  } else if (period === 'AM' && hours === 12) {
    hours = 0;
  }
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

/**
 * Get available dates from slots (Note: this function isn't used by the new components)
 */
export function getAvailableDates(slots: any[]): string[] {
  const dates = slots
    .filter(slot => slot.availableSpots > 0 && !isPastDate(slot.date))
    .map(slot => slot.date);
  
  return Array.from(new Set(dates)).sort();
}

/**
 * Group slots by date (Note: this function isn't used by the new components)
 */
export function groupSlotsByDate(slots: any[]): Record<string, any[]> {
  return slots.reduce((acc, slot) => {
    if (!acc[slot.date]) {
      acc[slot.date] = [];
    }
    acc[slot.date].push(slot);
    return acc;
  }, {} as Record<string, any[]>);
}

/**
 * Format duration (e.g., "3 hours", "2 days")
 */
export function formatDuration(duration: string): string {
  return duration;
}

/**
 * Get ISO date string (YYYY-MM-DD)
 * (This is your improved, robust version)
 */
export function getISODate(date?: Date | string | null): string {
  // Handle null/undefined - return today's date
  if (!date) {
    return new Date().toISOString().split('T')[0];
  }
  
  // If it's already a string in YYYY-MM-DD format, return it
  if (typeof date === 'string') {
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return date;
    }
    // Parse other string formats
    const parsedDate = new Date(date + 'T00:00:00Z');
    if (isNaN(parsedDate.getTime())) {
      console.error('Invalid date string:', date);
      return new Date().toISOString().split('T')[0];
    }
    return parsedDate.toISOString().split('T')[0];
  }
  
  // If it's a Date object
  if (date instanceof Date) {
    if (isNaN(date.getTime())) {
      console.error('Invalid Date object');
      return new Date().toISOString().split('T')[0];
    }
    return date.toISOString().split('T')[0];
  }
  
  // Fallback for unexpected types
  console.error('Unexpected date type:', typeof date);
  return new Date().toISOString().split('T')[0];
}