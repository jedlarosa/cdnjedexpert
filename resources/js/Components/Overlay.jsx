export default function Overlay({ sidebarToggle, onClose }) {
  return (
    <div
      onClick={onClose}
      aria-hidden="true"
      className={`fixed inset-0 z-9 bg-console-night/50 backdrop-blur-sm transition-opacity ${
        sidebarToggle ? 'block lg:hidden' : 'hidden'
      }`}
    />
  );
}
