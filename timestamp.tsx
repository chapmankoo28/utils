import { formatDate, formatRelativeTimestamp, formatTime, isValidDate } from '@/lib/datetime';
import { cn } from '@/lib/utils';

export function Timestamp({
  date,
  showDate = true,
  showTime = true,
  showSeconds = true,
  showRelativeTime = false,
  className,
}: {
  date: Date | number;
  showDate?: boolean;
  showTime?: boolean;
  showSeconds?: boolean;
  showRelativeTime?: boolean;
  className?: string;
}) {
  if (!showDate && !showTime && !showRelativeTime) {
    return null;
  }

  const timestamp = date instanceof Date ? date : new Date(date);
  if (!isValidDate(timestamp)) {
    return <time className={cn(className)}>-</time>;
  }

  const parts: string[] = [];
  if (showDate) {
    parts.push(formatDate(timestamp));
  }
  if (showTime) {
    parts.push(formatTime(timestamp, false, showSeconds));
  }
  if (showRelativeTime) {
    const relativeTime = formatRelativeTimestamp(timestamp);
    parts.push(parts.length ? `(${relativeTime})` : relativeTime);
  }

  return (
    <time className={cn(className)} dateTime={timestamp.toISOString()}>
      {parts.join(' ')}
    </time>
  );
}
