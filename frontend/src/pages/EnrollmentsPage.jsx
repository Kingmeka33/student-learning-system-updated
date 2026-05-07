import { useEffect, useMemo, useState } from 'react';
import { api, getErrorMessage } from '../api/api.js';
import Section from '../components/Section.jsx';

export default function EnrollmentsPage({ currentUser }) {
  const isAdmin = currentUser?.role === 'admin';
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [selectedCourseIds, setSelectedCourseIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const selectedStudent = useMemo(() => students.find((student) => student.id === studentId), [students, studentId]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [studentRes, courseRes] = await Promise.all([api.get('/students'), api.get('/courses')]);
      setStudents(studentRes.data);
      setCourses(courseRes.data);
      setError('');
    } catch (err) { setError(getErrorMessage(err, 'Could not load enrollments.')); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadData(); }, []);

  const toggleCourse = (courseId) => setSelectedCourseIds((current) => current.includes(courseId) ? current.filter((id) => id !== courseId) : [...current, courseId]);

  const enrollSelectedCourses = async (e) => {
    e.preventDefault();
    if (!studentId || selectedCourseIds.length === 0) { setError('Select a student and at least one course.'); return; }
    try {
      setSaving(true);
      for (const courseId of selectedCourseIds) await api.post(`/students/${studentId}/courses/${courseId}`);
      setSelectedCourseIds([]);
      await loadData();
    } catch (err) { setError(getErrorMessage(err, 'Could not enroll student. Duplicate enrollments are blocked.')); }
    finally { setSaving(false); }
  };

  const removeEnrollment = async (studentId, courseId) => {
    if (!confirm('Remove this enrollment?')) return;
    try { await api.delete(`/students/${studentId}/courses/${courseId}`); await loadData(); }
    catch (err) { setError(getErrorMessage(err, 'Could not remove enrollment.')); }
  };

  return <div className="page-grid">
    {isAdmin && <Section title="Multi-select Enrollment" subtitle="Select one student and multiple courses. Duplicate enrollments are rejected by the backend.">
      <form className="form-grid" onSubmit={enrollSelectedCourses}>
        <select value={studentId} onChange={(e) => setStudentId(e.target.value)} required><option value="">Select student</option>{students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}</select>
        <div className="multi-select-box">{courses.map((course) => <label className="check-card" key={course.id}><input type="checkbox" checked={selectedCourseIds.includes(course.id)} onChange={() => toggleCourse(course.id)} /><span><strong>{course.title}</strong><small>{course.code}</small></span></label>)}</div>
        <button className="btn primary" disabled={saving}>{saving ? 'Enrolling...' : `Enroll ${selectedCourseIds.length || ''} Course(s)`}</button>
      </form>
      {selectedStudent && <p className="helper-text">Selected student: <strong>{selectedStudent.name}</strong></p>}
    </Section>}

    <Section title="Current Enrollments" subtitle="Relationships are displayed from the backend many-to-many join table.">
      {error && <div className="alert error">{error}</div>}
      {loading ? <div className="loading">Loading enrollments...</div> : <div className="card-list">{students.map((student) => <article className="data-card" key={student.id}><div className="data-card-top"><div className="avatar">{student.name?.charAt(0)?.toUpperCase()}</div><div><h3>{student.name}</h3><p>{student.email}</p></div></div>{student.courses?.length ? student.courses.map((course) => <div className="pill-row" key={course.id}><span className="pill">{course.title}</span>{isAdmin && <button className="btn danger small-btn" onClick={() => removeEnrollment(student.id, course.id)}>Remove</button>}</div>) : <p>No courses enrolled.</p>}</article>)}{!students.length && <div className="empty-state">No enrollments yet.</div>}</div>}
    </Section>
  </div>;
}
