import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, Star, Calendar, Video, BookOpen, Monitor } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { mockAcademies } from '../data/mockData';
import { Course } from '../types';

const Academies: React.FC = () => {
  const [selectedAcademy, setSelectedAcademy] = useState<string | null>(null);

  const filteredCourses = selectedAcademy 
    ? mockAcademies.find(a => a.id === selectedAcademy)?.courses || []
    : mockAcademies.flatMap(a => a.courses);

  const getTypeIcon = (type: Course['type']) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'ebook': return <BookOpen className="w-4 h-4" />;
      case 'zoom': return <Monitor className="w-4 h-4" />;
      default: return <Video className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: Course['type']) => {
    switch (type) {
      case 'video': return 'Video Course';
      case 'ebook': return 'eBook';
      case 'zoom': return 'Live Session';
      default: return 'Course';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Choose Your Learning Path
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our specialized academies and find the perfect courses to advance your skills
          </p>
        </div>

        {/* Academy Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setSelectedAcademy(null)}
              className={`px-6 py-2 rounded-xl font-medium transition-all ${
                selectedAcademy === null
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Academies
            </button>
            {mockAcademies.map((academy) => (
              <button
                key={academy.id}
                onClick={() => setSelectedAcademy(academy.id)}
                className={`px-6 py-2 rounded-xl font-medium transition-all ${
                  selectedAcademy === academy.id
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {academy.name}
              </button>
            ))}
          </div>
        </div>

        {/* Academies Grid */}
        {!selectedAcademy && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {mockAcademies.map((academy) => (
              <Card key={academy.id} hover>
                <div className="flex flex-col md:flex-row gap-6">
                  <img 
                    src={academy.image} 
                    alt={academy.name}
                    className="w-full md:w-48 h-48 object-cover rounded-xl"
                  />
                  <div className="flex-1 space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900">{academy.name}</h3>
                    <p className="text-gray-600">{academy.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <BookOpen className="w-4 h-4" />
                        <span>{academy.courses.length} Courses</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>Expert Instructors</span>
                      </div>
                    </div>
                    <Button 
                      onClick={() => setSelectedAcademy(academy.id)}
                      className="w-full md:w-auto"
                    >
                      Explore Courses
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Courses Grid */}
        <div className="space-y-6">
          {selectedAcademy && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {mockAcademies.find(a => a.id === selectedAcademy)?.name} Courses
              </h2>
              <button
                onClick={() => setSelectedAcademy(null)}
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                ← Back to All Academies
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <Card key={course.id} hover>
                <div className="space-y-4">
                  <div className="relative">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center space-x-1 bg-white rounded-full px-3 py-1 text-sm font-medium">
                        {getTypeIcon(course.type)}
                        <span>{getTypeLabel(course.type)}</span>
                      </div>
                    </div>
                    {course.requiresSubscription && (
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        PREMIUM
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-gray-900">{course.title}</h3>
                    <p className="text-gray-600 text-sm">{course.description}</p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    {course.duration && (
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                    )}
                    {course.type === 'zoom' && course.scheduledDate && (
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(course.scheduledDate).toLocaleDateString()}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-orange-500" />
                      <span>4.8</span>
                    </div>
                  </div>

                  {course.type === 'zoom' && course.maxAttendees && (
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-blue-700 font-medium">
                          {course.currentAttendees || 0} / {course.maxAttendees} attendees
                        </span>
                        <div className="w-24 bg-blue-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ 
                              width: `${((course.currentAttendees || 0) / course.maxAttendees) * 100}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-2xl font-bold text-orange-600">
                      {course.price === 0 ? 'FREE' : `$${course.price}`}
                    </div>
                    <Link to={`/course/${course.id}`}>
                      <Button size="sm">
                        {course.price === 0 ? 'Join Session' : 'Enroll Now'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Subscription CTA */}
        <Card className="mt-16 bg-gradient-to-r from-sky-50 to-blue-50 border-sky-200">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Unlock Premium Content</h2>
              <p className="text-gray-600">
                Get unlimited access to all premium courses, live sessions, and exclusive content for just $25/month
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="text-lg">
                <span className="line-through text-gray-500">$300</span>
                <span className="text-2xl font-bold text-orange-600 ml-2">$25/month</span>
              </div>
              <Link to="/subscription">
                <Button variant="secondary" size="lg">
                  Start Subscription
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Academies;