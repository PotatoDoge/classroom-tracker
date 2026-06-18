import StudentSeat from '../StudentSeat/StudentSeat';
import './ClassroomGrid.css';

interface Student {
  id: number;
  name: string;
  grade: number;
  isPresent: boolean;
  gender: 'male' | 'female';
}

interface ClassroomGridProps {
  students: Student[];
  onToggleAttendance: (id: number) => void;
}

export default function ClassroomGrid({ students, onToggleAttendance }: ClassroomGridProps) {
  return (
    <section className="classroom-grid">
      <header className="classroom-header">
        <h2>Salón de Clases</h2>
        <p className="classroom-subtitle">Haz clic en un asiento para cambiar la asistencia</p>
      </header>

      <div className="seats-grid">
        {students.map(student => (
          <StudentSeat
            key={student.id}
            student={student}
            onToggleAttendance={onToggleAttendance}
          />
        ))}
      </div>
    </section>
  );
}
