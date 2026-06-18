import AttendanceBadge from '../AttendanceBadge/AttendanceBadge';
import './AttendanceList.css';

interface Student {
  id: number;
  name: string;
  grade: number;
  isPresent: boolean;
}

interface AttendanceListProps {
  students: Student[];
  onToggleAttendance: (id: number) => void;
}

export default function AttendanceList({ students, onToggleAttendance }: AttendanceListProps) {
  const totalPresent = students.filter(s => s.isPresent).length;

  return (
    <aside className="attendance-list">
      <header className="attendance-header">
        <h2>Lista de Asistencia</h2>
        <p className="attendance-count">
          {totalPresent} / {students.length} presentes
        </p>
      </header>

      <ul className="attendance-items">
        {students.map(student => (
          <li key={student.id} className="attendance-item">
            <span className="student-name">{student.name}</span>
            <div className="attendance-actions">
              <AttendanceBadge isPresent={student.isPresent} />
              <button
                className="btn-toggle-compact"
                onClick={() => onToggleAttendance(student.id)}
                title="Cambiar asistencia"
              >
                ⟲
              </button>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
