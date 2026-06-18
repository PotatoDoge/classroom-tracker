import './AttendanceBadge.css';

interface AttendanceBadgeProps {
    isPresent: boolean;
}

export default function AttendanceBadge({ isPresent }: AttendanceBadgeProps) {
    return (
        <span className={`badge ${isPresent ? 'badge-present' : 'badge-absent'}`}>
      {isPresent ? 'Presente' : 'Ausente'}
    </span>
    );
}