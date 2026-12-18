export default function ProgressCard({ label, value, detail, tone }) {
  return (
    <div className={`progress-card ${tone || ''}`}>
      <span>{label}</span><strong>{value}</strong>
      {detail && <small>{detail}</small>}
    </div>
  );
}
