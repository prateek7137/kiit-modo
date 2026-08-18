export default function WakeBanner({ show }) {
  if (!show) return null;
  return (
    <div className="wake-banner">
      <span className="wake-dot" />
      <span>
        We are asleep, I am calling KIIT MODO Founder - Mr. Prateek. Please hold on..
      </span>
    </div>
  );
}
