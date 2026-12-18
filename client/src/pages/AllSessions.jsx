import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { sessionApi } from '../services/api';
import SessionCard from '../components/SessionCard';

export default function AllSessions() {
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

  const grouped = sessions.reduce((groups, session) => {
    const [year, month, day] = String(session.studyDate).slice(0, 10).split('-').map(Number);
    const date = new Date(year, month - 1, day).toLocaleDateString(undefined, {
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
    });
    if (!groups[date]) groups[date] = [];
    groups[date].push(session);
    return groups;
  }, {});

  return (
    <main className="content-page">
      <div className="page-heading">
        <div><span className="eyebrow">PLAN AND TRACK</span><h1>All Study Sessions</h1></div>
        <Link className="primary-button" to="/sessions/add">+ Add Session</Link>
      </div>
      {error && <div className="form-error">{error}</div>}
      {loading ? <div className="page-loading">Loading sessions...</div> :
        sessions.length ? Object.entries(grouped).map(([date, items]) => (
          <section className="session-group" key={date}>
            <h2>{date}</h2>
            <div className="session-list">{items.map((session) =>
              <SessionCard key={session._id} session={session} now={now}
                onStatusChange={changeStatus} onDelete={deleteSession} />)}</div>
          </section>
        )) : <div className="empty-state"><h3>No study sessions yet</h3><p>Create your first session.</p>
          <Link className="primary-button" to="/sessions/add">Add Session</Link></div>}
    </main>
  );
}
