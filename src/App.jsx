import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import './App.css';
import SplashScreen from './components/common/SplashScreen';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import AdmissionsPage from './pages/AdmissionsPage';
import ResearchPage from './pages/ResearchPageNew';
import EventsPage from './pages/EventsPageNew';
import GalleryPage from './pages/GalleryPageNew';
import ContactPage from './pages/ContactPageNew';


function App() {
  const [showSplash, setShowSplash] = useState(false); // Temporarily disabled

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  );
}

export default App;
