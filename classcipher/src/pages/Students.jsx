import { useState, useEffect } from 'react';
import { getStudents } from '../services/api';

function Students() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getStudents()
            .then(data => {
                setStudents(data);
            })
            .catch(error => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <main className="page-shell">
                <div className="page-intro">
                    <p className="eyebrow">Our community</p>
                    <h1 className="page-title">Meet our students</h1>
                </div>
                <div className="notice" role="status">Loading student directory...</div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="page-shell">
                <div className="page-intro">
                    <p className="eyebrow">Our community</p>
                    <h1 className="page-title">Meet our students</h1>
                </div>
                <div className="notice notice-error" role="alert">
                    We couldn’t load the student directory. {error}
                </div>
            </main>
        );
    }

    return (
        <main className="page-shell">
            <div className="page-intro">
                <p className="eyebrow">Our community</p>
                <h1 className="page-title">Meet our students</h1>
                <p className="page-description">
                    Get to know the learners who make our school community what it is.
                </p>
            </div>
            {students.length === 0 ? (
                <div className="notice">The student directory is currently empty.</div>
            ) : (
                <div className="student-grid">
                    {students.map(student => (
                        <article className="student-card" key={student.id}>
                            <span className="student-avatar" aria-hidden="true">
                                {student.name?.trim().charAt(0).toUpperCase() || "S"}
                            </span>
                            <h3>{student.name}</h3>
                            <p>{student.email}</p>
                            <span className="student-course">{student.course}</span>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}

export default Students;