import './StudentSeat.css';
import studentMale from '../../assets/student-male.png';
import studentFemale from '../../assets/student-female.png';

interface Student {
  id: number;
  name: string;
  grade: number;
  isPresent: boolean;
  gender: 'male' | 'female';
}

interface StudentSeatProps {
  student: Student;
  onToggleAttendance: (id: number) => void;
}

export default function StudentSeat({ student, onToggleAttendance }: StudentSeatProps) {
  const avatarSrc = student.gender === 'male' ? studentMale : studentFemale;

  return (
    <button
      className={`student-seat ${student.isPresent ? 'seat-present' : 'seat-absent'}`}
      onClick={() => onToggleAttendance(student.id)}
      title={`${student.name} - ${student.isPresent ? 'Presente' : 'Ausente'}`}
    >
      <img src={avatarSrc} alt={student.name} className="seat-avatar" />
      <div className="seat-status-icon">
        {student.isPresent ? '✓' : '✕'}
      </div>
      <div className="seat-name">{student.name}</div>
    </button>
  );
}
