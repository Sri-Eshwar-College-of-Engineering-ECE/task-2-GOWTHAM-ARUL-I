import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import axios from 'axios';

// --- CSS STYLES (SaaS Look) ---
const styles = {
  navbar: { display: 'flex', justifyContent: 'space-between', padding: '15px 50px', background: '#ffffff', borderBottom: '1px solid #eee', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 },
  logo: { fontSize: '24px', fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' },
  container: { padding: '50px', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginTop: '30px' },
  card: { padding: '30px', borderRadius: '12px', border: '1px solid #e5e7eb', transition: '0.3s', cursor: 'pointer', textDecoration: 'none', color: 'inherit', display: 'block', backgroundColor: '#fff' },
  cardHover: { boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', transform: 'translateY(-5px)' },
  detailBox: { marginTop: '30px', padding: '60px', backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }
};

// --- HOME PAGE COMPONENT ---
const Home = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/courses')
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={{ fontSize: '38px', color: '#111827', fontWeight: '800' }}>Explore Your Learning Path</h1>
      <p style={{ color: '#6b7280', fontSize: '18px', marginBottom: '40px' }}>Select a track to dive deep into the curriculum and module details.</p>
      
      <div style={styles.grid}>
        {courses.map(course => (
          <Link to={`/course/${course.id}`} key={course.id} style={styles.card} 
                onMouseEnter={(e) => {
                  Object.assign(e.currentTarget.style, styles.cardHover);
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, { boxShadow: 'none', transform: 'translateY(0)' });
                }}>
            <span style={{ color: '#2563eb', fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Available Module</span>
            <h3 style={{ margin: '12px 0', fontSize: '24px', color: '#1f2937' }}>{course.title}</h3>
            <p style={{ color: '#4b5563', lineHeight: '1.5' }}>{course.description}</p>
            <div style={{ marginTop: '24px', color: '#2563eb', fontWeight: '600' }}>Explore Syllabus →</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

// --- COURSE DETAILS PAGE COMPONENT ---
const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/courses`)
      .then(res => {
        const found = res.data.find(c => c.id === parseInt(id));
        setCourse(found);
      });
  }, [id]);

  if (!course) return <div style={styles.container}>Fetching curriculum data...</div>;

  return (
    <div style={styles.container}>
      <Link to="/" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>←</span> Back to Dashboard
      </Link>
      
      <div style={styles.detailBox}>
        <div style={{ maxWidth: '800px' }}>
          <span style={{ backgroundColor: '#eff6ff', color: '#2563eb', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' }}>
            Official Curriculum
          </span>
          <h1 style={{ fontSize: '48px', margin: '20px 0', color: '#111827' }}>{course.title}</h1>
          <p style={{ fontSize: '20px', color: '#4b5563', lineHeight: '1.7', marginBottom: '40px' }}>
            {course.description} This comprehensive module is designed to take you from foundational concepts to advanced industry implementation.
          </p>
          
          <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '40px' }}>
            <h3 style={{ fontSize: '22px', marginBottom: '20px', color: '#111827' }}>Core Learning Objectives</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ color: '#4b5563' }}>• Industry Architecture Standards</div>
                <div style={{ color: '#4b5563' }}>• Real-world Project Implementation</div>
                <div style={{ color: '#4b5563' }}>• Performance Optimization</div>
                <div style={{ color: '#4b5563' }}>• Secure Deployment Workflows</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  return (
    <Router>
      <nav style={styles.navbar}>
        <Link to="/" style={styles.logo}>Lumina<span style={{color: '#111'}}>Learn</span></Link>
        <div style={{ display: 'flex', gap: '30px', fontWeight: '500' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#111827' }}>Dashboard</Link>
          <span style={{ color: '#6b7280', cursor: 'pointer' }}>Resources</span>
          <span style={{ color: '#6b7280', cursor: 'pointer' }}>Account Settings</span>
        </div>
      </nav>

      <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course/:id" element={<CourseDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;