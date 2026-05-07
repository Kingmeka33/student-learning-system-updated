import { useEffect, useState } from 'react';
import { api, getErrorMessage } from '../api/api.js';
import Section from '../components/Section.jsx';

const emptyForm = { bio: '', avatarUrl: '', studentId: '' };

export default function ProfilesPage({ currentUser }) {
  const isAdmin = currentUser?.role === 'admin';
  const [profiles, setProfiles] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const [profileRes, studentRes] = await Promise.all([
        api.get('/profiles', { params: { search } }),
        api.get('/students'),
      ]);
      setProfiles(profileRes.data);
      setStudents(studentRes.data);
      setError('');
    } catch (err) { setError(getErrorMessage(err, 'Could not load profiles.')); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadData(); }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      editingId ? await api.patch(`/profiles/${editingId}`, form) : await api.post('/profiles', form);
      setForm(emptyForm); setEditingId(null); await loadData();
    } catch (err) { setError(getErrorMessage(err, 'Could not save profile.')); }
  };
  const startEdit = (profile) => { setEditingId(profile.id); setForm({ bio: profile.bio, avatarUrl: profile.avatarUrl || '', studentId: profile.student?.id || '' }); };
  const deleteProfile = async (id) => {
    if (!confirm('Delete this profile?')) return;
    try { await api.delete(`/profiles/${id}`); await loadData(); }
    catch (err) { setError(getErrorMessage(err, 'Could not delete profile.')); }
  };

  return <div className="page-grid">
    {isAdmin && <Section title={editingId ? 'Update Profile' : 'Add Profile'} subtitle="Profiles demonstrate the one-to-one student relationship.">
      <form className="form-grid" onSubmit={saveProfile}>
        <input placeholder="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} required />
        <input placeholder="Avatar URL" value={form.avatarUrl} onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })} />
        <select value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required>
          <option value="">Select student</option>{students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}
        </select>
        <button className="btn primary">{editingId ? 'Update Profile' : 'Save Profile'}</button>
        {editingId && <button type="button" className="btn ghost" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
      </form>
    </Section>}
    <Section title="Profiles" subtitle="Avatar URLs are displayed as rounded images." actions={<div className="search-row"><input placeholder="Search profiles..." value={search} onChange={(e) => setSearch(e.target.value)} /><button className="btn dark" onClick={loadData}>Search</button></div>}>
      {error && <div className="alert error">{error}</div>}
      {loading ? <div className="loading">Loading profiles...</div> : <div className="card-list">{profiles.map((profile) => <article className="data-card" key={profile.id}><div className="data-card-top"><img className="avatar image" src={profile.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=student'} alt="avatar" /><div><h3>{profile.student?.name || 'Unlinked profile'}</h3><p>{profile.bio}</p></div></div>{isAdmin && <div className="actions"><button className="btn success" onClick={() => startEdit(profile)}>Edit</button><button className="btn danger" onClick={() => deleteProfile(profile.id)}>Delete</button></div>}</article>)}{!profiles.length && <div className="empty-state">No profiles found.</div>}</div>}
    </Section>
  </div>;
}
