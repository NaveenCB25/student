export function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`section-card p-6 ${hover ? 'transition duration-200 hover:-translate-y-1 hover:border-primary/30' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
