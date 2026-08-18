export default function WakeBanner({ show }) {
  if (!show) return null;
  return (
    <div className="wake-banner">
      <span className="wake-dot" />
      <span>
        Server was asleep — waking it up now, this can take up to 30-40s on the first request.
      </span>
    </div>
  );
}
