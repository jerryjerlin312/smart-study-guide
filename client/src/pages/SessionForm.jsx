import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { sessionApi } from '../services/api';

export default function SessionForm({ editing = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ subject: '', topic: '', studyDate: '', duration: '', reminderTime: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!editing) return;
    sessionApi.getOne(id)
      .then(({ session }) => setForm({
        subject: session.subject,
        topic: session.topic,
        studyDate: new Date(session.studyDate).toISOString().slice(0, 10),
        duration: String(session.duration),
        reminderTime: session.reminderTime,
      }))
      .catch((err) => setError(err.message));
  }, [editing, id]);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    if (!form.subject || !form.topic || !form.studyDate || !form.duration || !form.reminderTime) {
      return setError('Every field is required');
    }
    if (Number(form.duration) <= 0) return setError('Duration must be greater than zero');
    setLoading(true);
    try {
      if (editing) await sessionApi.update(id, form);
      else await sessionApi.create(form);
      setSuccess(editing ? 'Session updated successfully' : 'Session added successfully');
      setTimeout(() => navigate('/dashboard'), 500);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <main className="content-page">
      <div className="page-heading">
        <div><span className="eyebrow">STUDY SESSION</span>
          <h1>{editing ? 'Edit Session' : 'Add New Session'}</h1></div>
      </div>
      <section className="form-card">
        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}
        <form onSubmit={submit}>
          <div className="form-grid">
            <label>Subject<input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></label>
            <label>Topic<input value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} required /></label>
            <label>Study Date<input type="date" value={form.studyDate} onChange={(e) => setForm({ ...form, studyDate: e.target.value })} required /></label>
            <label>Duration in Minutes<input type="number" min="1" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} required /></label>
            <label>Reminder Time<input type="time" value={form.reminderTime} onChange={(e) => setForm({ ...form, reminderTime: e.target.value })} required /></label>
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="primary-button" disabled={loading}>
              {loading ? 'Saving...' : editing ? 'Save Changes' : 'Save Session'}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
