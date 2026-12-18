import { Link } from 'react-router-dom';
import ReminderBadge from './ReminderBadge';

export default function SessionCard({ session, onStatusChange, onDelete, now }) {
  const [year, month, day] = String(session.studyDate).slice(0, 10).split('-').map(Number);
  const date = new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
  });
  return (
    <article className="session-card">
      <div className="session-card-main">
        <span className="subject-icon">{session.subject.charAt(0).toUpperCase()}</span>
        <div><h3>{session.subject}</h3><p>{session.topic}</p>
          <small>{date} at {session.reminderTime} · {session.duration} min</small></div>
      </div>
      <div className="session-actions">
        <ReminderBadge session={session} now={now} />
        <button type="button" className="status-button" onClick={() => onStatusChange(session)}>
          {session.status === 'Completed' ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <Link className="edit-link" to={`/sessions/edit/${session._id}`}>Edit</Link>
        <button type="button" className="delete-button" onClick={() => onDelete(session._id)}>Delete</button>
      </div>
    </article>
  );
}
