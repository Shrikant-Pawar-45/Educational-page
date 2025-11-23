import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, Clock } from 'lucide-react';

const CoursesPage = () => {
  const courses = [
    { title: 'Computer Science', students: '2,500+', duration: '4 years' },
    { title: 'Data Science', students: '1,800+', duration: '3 years' },
    { title: 'AI & Machine Learning', students: '1,200+', duration: '2 years' },
    { title: 'Software Engineering', students: '3,000+', duration: '4 years' }
  ];

  return (
    <div>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-accent-600 to-secondary-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-heading font-bold text-primary-900">EduExplore</span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="font-medium text-neutral-700 hover:text-accent-600">Home</Link>
              <Link to="/about" className="font-medium text-neutral-700 hover:text-accent-600">About</Link>
              <Link to="/courses" className="font-medium text-accent-600">Courses</Link>
              <Link to="/admissions" className="font-medium text-neutral-700 hover:text-accent-600">Admissions</Link>
              <Link to="/research" className="font-medium text-neutral-700 hover:text-accent-600">Research</Link>
              <Link to="/events" className="font-medium text-neutral-700 hover:text-accent-600">Events</Link>
              <Link to="/gallery" className="font-medium text-neutral-700 hover:text-accent-600">Gallery</Link>
              <Link to="/contact" className="font-medium text-neutral-700 hover:text-accent-600">Contact</Link>
            </nav>
            
            <button className="bg-gradient-to-r from-accent-600 to-secondary-600 text-white px-6 py-2 rounded-lg font-medium">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-900 mb-6">Our Courses</h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Explore our comprehensive range of courses designed to prepare you for the future.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-neutral-100 p-6 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-accent-600 to-secondary-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary-900 mb-2">{course.title}</h3>
                <div className="space-y-2 text-sm text-neutral-600">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    {course.students} students
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {course.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;
