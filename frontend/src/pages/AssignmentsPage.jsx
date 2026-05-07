import { useEffect, useState } from 'react';
import { api, getErrorMessage } from '../api/api.js';
import Section from '../components/Section.jsx';

const emptyForm = { title: '', dueDate: '', courseId: '' };

export default function AssignmentsPage({ currentUser }) {
  const isAdmin = currentUser?.role === 'admin';
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const [assignmentRes, courseRes] = await Promise.all([api.get('/assignments', { params: { search } }), api.get('/courses')]);
      setAssignments(assignmentRes.data);
      setCourses(courseRes.data);
      setError('');
    } catch (err) { setError(getErrorMessage(err, 'Could not load assignments.')); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadData(); }, []);

  const saveAssignment = async (e) => {
    e.preventDefault();
    try {
      editingId ? await api.patch(`/assignments/${editingId}`, form) : await api.post('/assignments', form);
      setForm(emptyForm); setEditingId(null); await loadData();
    } catch (err) { setError(getErrorMessage(err, 'Could not save assignment.')); }
  };
  const startEdit = (assignment) => { setEditingId(assignment.id); setForm({ title: assignment.title, dueDate: assignment.dueDate, courseId: assignment.course?.id || '' }); };
  const deleteAssignment = async (id) => {
    if (!confirm('Delete this assignment?')) return;
    try { await api.delete(`/assignments/${id}`); await loadData(); }
    catch (err) { setError(getErrorMessage(err, 'Could not delete assignment.')); }
  };

  return <div className="page-grid">
    {isAdmin && <Section title={editingId ? 'Update Assignment' : 'Add Assignment'} subtitle="Assignments belong to exactly one course.">
      <form className="form-grid" onSubmit={saveAssignment}>
        <input placeholder="Assignment title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required />
        <select value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })} required><option value="">Select course</option>{courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}</select>
        <button className="btn primary">{editingId ? 'Update Assignment' : 'Save Assignment'}</button>
        {editingId && <button type="button" className="btn ghost" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
      </form>
    </Section>}
    <Section title="Assignments" subtitle="Search and manage course work." actions={<div className="search-row"><input placeholder="Search assignments..." value={search} onChange={(e) => setSearch(e.target.value)} /><button className="btn dark" onClick={loadData}>Search</button></div>}>
      {error && <div className="alert error">{error}</div>}
      {loading ? <div className="loading">Loading assignments...</div> : <div className="card-list">{assignments.map((assignment) => <article className="data-card" key={assignment.id}><span className="badge">Due {assignment.dueDate}</span><h3>{assignment.title}</h3><p><strong>Course:</strong> {assignment.course?.title || 'No course linked'}</p>{isAdmin && <div className="actions"><button className="btn success" onClick={() => startEdit(assignment)}>Edit</button><button className="btn danger" onClick={() => deleteAssignment(assignment.id)}>Delete</button></div>}</article>)}{!assignments.length && <div className="empty-state">No assignments found.</div>}</div>}
    </Section>
  </div>;
}
