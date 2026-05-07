import { useState } from 'react';
import { clearAuthSession, getCurrentUser } from './api/api.js';
import AssignmentsPage from './pages/AssignmentsPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import EnrollmentsPage from './pages/EnrollmentsPage.jsx';
import ProfilesPage from './pages/ProfilesPage.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import './styles.css';

function App() {
  const [activePage, setActivePage] = useState('students');
  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  const pages = [
    { id: 'students', label: 'Students' },
    { id: 'profiles', label: 'Profiles' },
    { id: 'courses', label: 'Courses' },
    { id: 'assignments', label: 'Assignments' },
    { id: 'enrollments', label: 'Enrollments' },
  ];

  const logout = () => {
    clearAuthSession();
    setCurrentUser(null);
  };

  if (!currentUser) return <AuthPage onAuthenticated={setCurrentUser} />;

  const renderPage = () => {
    const props = { currentUser };
    switch (activePage) {
      case 'profiles': return <ProfilesPage {...props} />;
      case 'courses': return <CoursesPage {...props} />;
      case 'assignments': return <AssignmentsPage {...props} />;
      case 'enrollments': return <EnrollmentsPage {...props} />;
      default: return <StudentsPage {...props} />;
    }
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="brand">
          <span className="logo-mark">🎓</span>
          <div>
            <h1>Student Learning System</h1>
            <p>Students, profiles, courses, assignments and enrollments.</p>
          </div>
        </div>
        <div className="user-chip">
          <span>{currentUser.name}</span>
          <strong>{currentUser.role}</strong>
          <button className="btn ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      <nav className="tab-nav">
        {pages.map((page) => (
          <button key={page.id} className={activePage === page.id ? 'tab active' : 'tab'} onClick={() => setActivePage(page.id)}>
            {page.label}
          </button>
        ))}
      </nav>

      <main className="main-content">{renderPage()}</main>
    </div>
  );
}

export default App;
