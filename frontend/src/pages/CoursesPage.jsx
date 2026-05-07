import { useEffect, useState } from 'react';
import { api, getErrorMessage } from '../api/api.js';
import Section from '../components/Section.jsx';

const emptyForm = { title: '', code: '' };

export default function CoursesPage({ currentUser }) {
  const isAdmin = currentUser?.role === 'admin';
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/courses', { params: { search } });
      setCourses(res.data);
      setError('');
    } catch (err) { setError(getErrorMessage(err, 'Could not load courses.')); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadCourses(); }, []);

  const saveCourse = async (e) => {
    e.preventDefault();
    try {
      editingId ? await api.patch(`/courses/${editingId}`, form) : await api.post('/courses', form);
      setForm(emptyForm); setEditingId(null); await loadCourses();
    } catch (err) { setError(getErrorMessage(err, 'Could not save course.')); }
  };
  const startEdit = (course) => { setEditingId(course.id); setForm({ title: course.title, code: course.code }); };
  const deleteCourse = async (id) => {
    if (!confirm('Soft delete this course?')) return;
    try { await api.delete(`/courses/${id}`); await loadCourses(); }
    catch (err) { setError(getErrorMessage(err, 'Could not delete course.')); }
  };

  return <div className="page-grid">
    {isAdmin && <Section title={editingId ? 'Update Course' : 'Add Course'} subtitle="Courses demonstrate one-to-many assignments and soft delete.">
      <form className="form-grid" onSubmit={saveCourse}>
        <input placeholder="Course title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input placeholder="Course code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} required />
        <button className="btn primary">{editingId ? 'Update Course' : 'Save Course'}</button>
        {editingId && <button type="button" className="btn ghost" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
      </form>
    </Section>}
    <Section title="Courses" subtitle="Courses display assignments and enrolled students." actions={<div className="search-row"><input placeholder="Search courses..." value={search} onChange={(e) => setSearch(e.target.value)} /><button className="btn dark" onClick={loadCourses}>Search</button></div>}>
      {error && <div className="alert error">{error}</div>}
      {loading ? <div className="loading">Loading courses...</div> : <div className="card-list">{courses.map((course) => <article className="data-card" key={course.id}><span className="badge">{course.code}</span><h3>{course.title}</h3><p><strong>Assignments:</strong> {course.assignments?.map((a) => a.title).join(', ') || 'None'}</p><p><strong>Students:</strong> {course.students?.map((s) => s.name).join(', ') || 'None'}</p>{isAdmin && <div className="actions"><button className="btn success" onClick={() => startEdit(course)}>Edit</button><button className="btn danger" onClick={() => deleteCourse(course.id)}>Delete</button></div>}</article>)}{!courses.length && <div className="empty-state">No courses found.</div>}</div>}
    </Section>
  </div>;
}
