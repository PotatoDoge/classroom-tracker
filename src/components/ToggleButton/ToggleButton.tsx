import './ToggleButton.css';

interface ToggleButtonProps {
  onClick: () => void;
  title?: string;
}

export default function ToggleButton({ onClick, title = "Cambiar asistencia" }: ToggleButtonProps) {
  return (
    <button
      className="btn-toggle-compact"
      onClick={onClick}
      title={title}
    >
      ⟲
    </button>
  );
}
