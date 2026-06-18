import AttendanceBadge from '../AttendanceBadge/AttendanceBadge';
import './StudentCard.css';


interface StudentCardProps {
    student: any;
    onToggleAttendance: (id: number) => void;
}

export default function StudentCard({student, onToggleAttendance}: StudentCardProps) {
    return (
        <div className="student-card">
            <div className="student-info">
                <h3>{student.name}</h3>
                <p>Calificación: <strong>{student.grade}/10</strong></p>
            </div>

            <div className="student-actions">
                <AttendanceBadge isPresent={student.isPresent}/>
                <button
                    className="btn-toggle"
                    onClick={() => onToggleAttendance(student.id)}
                >
                    Cambiar Asistencia
                </button>
            </div>
        </div>
    );
}