export default function LiWrapper({ children, className = "" }) {
  return (
    <li className={className}>
      {children}
    </li>
  );
}
