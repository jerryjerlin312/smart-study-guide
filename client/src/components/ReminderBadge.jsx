export function getReminderStatus(session, now = new Date()) {
  if (session.status === 'Completed') return { label: 'Completed', className: 'completed' };
  const dateOnly = String(session.studyDate).slice(0, 10);
  const [year, month, day] = dateOnly.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const [hours, minutes] = session.reminderTime.split(':').map(Number);
  const reminder = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sessionDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  if (sessionDay.getTime() < today.getTime()) return { label: 'Overdue', className: 'overdue' };
  if (sessionDay.getTime() === today.getTime() && reminder.getTime() <= now.getTime()) {
    return { label: 'Due Now', className: 'due-now' };
  }
  if (sessionDay.getTime() === today.getTime()) return { label: 'Upcoming', className: 'upcoming' };
  return { label: 'Upcoming', className: 'upcoming' };
}

export default function ReminderBadge({ session, now }) {
  const status = getReminderStatus(session, now);
  return <span className={`badge ${status.className}`}>{status.label}</span>;
}
