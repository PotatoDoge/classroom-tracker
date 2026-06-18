import { useState } from 'react';
import AttendanceList from '../../components/AttendanceList/AttendanceList';
import ClassroomGrid from '../../components/ClassroomGrid/ClassroomGrid';
import './Dashboard.css';

export default function Dashboard() {
    const [students, setStudents] = useState([
        { id: 1, name: 'Ana López', grade: 9.5, isPresent: true },
        { id: 2, name: 'Carlos Gómez', grade: 8.0, isPresent: false },
        { id: 3, name: 'María Rodríguez', grade: 10, isPresent: true },
        { id: 4, name: 'Juandawdawdawdwadawdwad adwwaawwaawwad dawkdbawhjdbahjwbdhjwadhjbawhjdbahjwdbhjawbdhjawbdhjwabhj Pérez', grade: 7.5, isPresent: true },
        { id: 5, name: 'Sofía Martínez', grade: 9.0, isPresent: false },
        { id: 6, name: 'Diego Torres', grade: 8.5, isPresent: true },
    ]);

    const toggleAttendance = (id: number) => {
        const updatedStudents = students.map(student => {
            if (student.id === id) {
                return { ...student, isPresent: !student.isPresent };
            }
            return student;
        });
        setStudents(updatedStudents);
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Classroom Tracker 📋</h1>
            </header>

            <div className="dashboard-layout">
                <AttendanceList 
                    students={students} 
                    onToggleAttendance={toggleAttendance} 
                />
                <ClassroomGrid 
                    students={students} 
                    onToggleAttendance={toggleAttendance} 
                />
            </div>
        </div>
    );
}