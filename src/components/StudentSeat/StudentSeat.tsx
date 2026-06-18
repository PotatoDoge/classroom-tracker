import './StudentSeat.css';

interface Student {
  id: number;
  name: string;
  grade: number;
  isPresent: boolean;
}

interface StudentSeatProps {
  student: Student;
  onToggleAttendance: (id: number) => void;
}

export default function StudentSeat({ student, onToggleAttendance }: StudentSeatProps) {
  return (
    <button
      className={`student-seat ${student.isPresent ? 'seat-present' : 'seat-absent'}`}
      onClick={() => onToggleAttendance(student.id)}
      title={`${student.name} - ${student.isPresent ? 'Presente' : 'Ausente'}`}
    >
      <div className="seat-icon">
        {student.isPresent ? '✓' : '✕'}
      </div>
      <div className="seat-name">{student.name}</div>
    </button>
  );
}
