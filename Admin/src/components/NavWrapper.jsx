export default function NavWrapper({ children, className = "" }) {
  return (
    <nav className={className}>
      {children}
    </nav>
  );
}
