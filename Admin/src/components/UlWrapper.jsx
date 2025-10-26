export default function UlWrapper({ children, className = "" }) {
  return (
    <ul className={`${className}`}>
      {children}
    </ul>
  );
}
