import { useEffect, useMemo, useState } from 'react';
import { api, getErrorMessage } from '../api/api.js';
import Section from '../components/Section.jsx';

const emptyForm = { name: '', email: '' };

export default function StudentsPage({ currentUser }) {
  const isAdmin = currentUser?.role === 'admin';
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const title = useMemo(() => (editingId ? 'Update Student' : 'Add Student'), [editingId]);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/students', { params: { search } });
      setStudents(res.data);
      setError('');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load students.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadStudents(); }, []);

  const saveStudent = async (e) => {
    e.preventDefault();
    try {
      editingId ? await api.patch(`/students/${editingId}`, form) : await api.post('/students', form);
      setForm(emptyForm);
      setEditingId(null);
      await loadStudents();
    } catch (err) {
      setError(getErrorMessage(err, 'Could not save student.'));
    }
  };

  const startEdit = (student) => {
    setEditingId(student.id);
    setForm({ name: student.name, email: student.email });
  };

  const deleteStudent = async (id) => {
    if (!confirm('Delete this student and related profile/enrollments?')) return;
    try {
      await api.delete(`/students/${id}`);
      await loadStudents();
    } catch (err) {
      setError(getErrorMessage(err, 'Could not delete student.'));
    }
  };

  return (
    <div className="page-grid">
      {isAdmin && (
        <Section title={title} subtitle="Create and edit student records.">
          <form className="form-grid" onSubmit={saveStudent}>
            <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <button className="btn primary">{editingId ? 'Update Student' : 'Save Student'}</button>
            {editingId && <button type="button" className="btn ghost" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
          </form>
        </Section>
      )}

      <Section title="Students" subtitle="Students are loaded with their profile and enrolled courses." actions={<div className="search-row"><input placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)} /><button className="btn dark" onClick={loadStudents}>Search</button></div>}>
        {error && <div className="alert error">{error}</div>}
        {loading ? <div className="loading">Loading students...</div> : (
          <div className="card-list">
            {students.map((student) => (
              <article className="data-card" key={student.id}>
                <div className="data-card-top"><div className="avatar">{student.name?.charAt(0)?.toUpperCase()}</div><div><h3>{student.name}</h3><p>{student.email}</p></div></div>
                <p><strong>Profile:</strong> {student.profile?.bio || 'No profile yet'}</p>
                <p><strong>Courses:</strong> {student.courses?.map((c) => c.title).join(', ') || 'No enrollments'}</p>
                {isAdmin && <div className="actions"><button className="btn success" onClick={() => startEdit(student)}>Edit</button><button className="btn danger" onClick={() => deleteStudent(student.id)}>Delete</button></div>}
              </article>
            ))}
            {!students.length && <div className="empty-state">No students found.</div>}
          </div>
        )}
      </Section>
    </div>
  );
}
