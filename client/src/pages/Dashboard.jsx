import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { sessionApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProgressCard from '../components/ProgressCard';
import SessionCard from '../components/SessionCard';

export default function Dashboard() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [now, setNow] = useState(new Date());

  const loadSessions = async () => {
    try { const data = await sessionApi.getAll(); setSessions(data.sessions); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    loadSessions();
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const today = new Date();
  const todaySessions = sessions.filter((session) => {
    const [year, month, day] = String(session.studyDate).slice(0, 10).split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate();
  });
  const completed = todaySessions.filter((session) => session.status === 'Completed');
  const pending = todaySessions.filter((session) => session.status === 'Pending');
  const completedMinutes = completed.reduce((total, session) => total + session.duration, 0);
  const percentage = todaySessions.length ? Math.round((completed.length / todaySessions.length) * 100) : 0;

  const changeStatus = async (session) => {
    const status = session.status === 'Completed' ? 'Pending' : 'Completed';
    try { await sessionApi.updateStatus(session._id, status); await loadSessions(); }
    catch (err) { setError(err.message); }
  };
  const deleteSession = async (id) => {
    if (!window.confirm('Delete this study session?')) return;
    try { await sessionApi.remove(id); await loadSessions(); }
    catch (err) { setError(err.message); }
  };

  return (
    <main className="content-page">
      <div className="page-heading">
        <div><span className="eyebrow">TODAY'S OVERVIEW</span>
          <h1>Welcome back, {user?.name}</h1></div>
        <div className="quick-actions">
          <Link className="secondary-button" to="/sessions">View All Sessions</Link>
          <Link className="primary-button" to="/sessions/add">+ Add New Session</Link>
        </div>
      </div>
      {error && <div className="form-error">{error}</div>}
      {loading ? <div className="page-loading">Loading sessions...</div> : (
        <>
          <section className="progress-grid">
            <ProgressCard label="Today's Sessions" value={todaySessions.length} tone="purple" />
            <ProgressCard label="Completed" value={completed.length} detail={`${percentage}% complete`} tone="green" />
            <ProgressCard label="Pending" value={pending.length} tone="amber" />
            <ProgressCard label="Minutes Completed" value={completedMinutes} detail="study minutes" tone="blue" />
          </section>
          <section className="daily-progress">
            <div className="section-heading"><h2>Daily Progress</h2><strong>{percentage}%</strong></div>
            <div className="progress-bar"><span style={{ width: `${percentage}%` }} /></div>
            <small>{completed.length} completed · {pending.length} pending</small>
          </section>
          <section>
            <div className="section-heading"><h2>Today's Schedule</h2></div>
            {todaySessions.length ? (
              <div className="session-list">
                {todaySessions.map((session) => (
                  <SessionCard key={session._id} session={session} now={now}
                    onStatusChange={changeStatus} onDelete={deleteSession} />
                ))}
              </div>
            ) : <div className="empty-state"><h3>No sessions for today</h3><p>Add a study session to start planning.</p>
              <Link className="primary-button" to="/sessions/add">Add Session</Link></div>}
          </section>
        </>
      )}
    </main>
  );
}
