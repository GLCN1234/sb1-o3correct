import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Clock, Users, Star, Play, BookOpen, Calendar, Monitor, Lock } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { mockAcademies } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';

const CourseDetail: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { user, isAuthenticated } = useAuth();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const course = mockAcademies
    .flatMap(academy => academy.courses)
    .find(course => course.id === courseId);

  const academy = mockAcademies.find(a => 
    a.courses.some(c => c.id === courseId)
  );

  if (!course || !academy) {
    return <Navigate to="/academies" replace />;
  }

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      // Redirect to login
      return;
    }

    if (course.price === 0) {
      // Free course - direct enrollment
      setIsEnrolling(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsEnrolling(false);
      // Show success message
      return;
    }

    if (course.requiresSubscription && user?.subscriptionStatus === 'active') {
      // User has subscription, direct access
      return;
    }

    // Show payment modal
    setShowPayment(true);
  };

  const getTypeIcon = () => {
    switch (course.type) {
      case 'video': return <Play className="w-5 h-5" />;
      case 'ebook': return <BookOpen className="w-5 h-5" />;
      case 'zoom': return <Monitor className="w-5 h-5" />;
    }
  };

  const isEnrolled = user?.purchasedCourses.includes(course.id) || 
    (course.requiresSubscription && user?.subscriptionStatus === 'active');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <Card>
              <div className="space-y-6">
                <div className="relative">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center space-x-1 bg-white rounded-full px-3 py-2 font-medium">
                      {getTypeIcon()}
                      <span className="capitalize">{course.type}</span>
                    </div>
                  </div>
                  {course.requiresSubscription && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold px-3 py-2 rounded-full">
                      PREMIUM
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span className={`px-3 py-1 rounded-full font-medium bg-gradient-to-r ${academy.color} text-white`}>
                      {academy.name}
                    </span>
                  </div>
                  
                  <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
                  <p className="text-lg text-gray-600">{course.description}</p>

                  <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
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
                      <span>4.8 (127 reviews)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>1,234 students</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Course Content */}
            {course.lessons && course.lessons.length > 0 && (
              <Card>
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900">Course Content</h2>
                  <div className="space-y-2">
                    {course.lessons.map((lesson, index) => (
                      <div key={lesson.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center space-x-4">
                          <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{lesson.title}</h3>
                            <p className="text-sm text-gray-500">{lesson.duration}</p>
                          </div>
                        </div>
                        {!isEnrolled && (
                          <Lock className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}

            {/* What You'll Learn */}
            <Card>
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">What You'll Learn</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <li className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-orange-500" />
                    <span>Master the fundamentals and advanced concepts</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-orange-500" />
                    <span>Build real-world projects and portfolios</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-orange-500" />
                    <span>Get industry-recognized certification</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-orange-500" />
                    <span>Access to exclusive community and resources</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Enrollment Card */}
            <Card>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {course.price === 0 ? 'FREE' : `$${course.price}`}
                  </div>
                  {course.requiresSubscription && (
                    <p className="text-sm text-gray-600">
                      Or included with $25/month subscription
                    </p>
                  )}
                </div>

                {course.type === 'zoom' && course.maxAttendees && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-center space-y-2">
                      <div className="text-sm text-blue-700 font-medium">
                        {course.currentAttendees || 0} / {course.maxAttendees} spots filled
                      </div>
                      <div className="w-full bg-blue-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all" 
                          style={{ 
                            width: `${((course.currentAttendees || 0) / course.maxAttendees) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {isEnrolled ? (
                    <Button className="w-full" size="lg">
                      {course.type === 'zoom' ? 'Join Live Session' : 'Continue Learning'}
                    </Button>
                  ) : (
                    <>
                      <Button 
                        className="w-full" 
                        size="lg"
                        onClick={handleEnroll}
                        disabled={isEnrolling}
                      >
                        {isEnrolling ? 'Enrolling...' : 
                         course.price === 0 ? 'Enroll Free' : 'Enroll Now'}
                      </Button>
                      
                      {course.requiresSubscription && (
                        <Button variant="secondary" className="w-full">
                          Get Subscription Access
                        </Button>
                      )}
                    </>
                  )}
                </div>

                <div className="text-center text-sm text-gray-500">
                  <p>30-day money-back guarantee</p>
                  <p>Full lifetime access</p>
                  <p>Access on mobile and desktop</p>
                </div>
              </div>
            </Card>

            {/* Course Info */}
            <Card>
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Course Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Skill Level</span>
                    <span className="font-medium">All Levels</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Language</span>
                    <span className="font-medium">English</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Certificate</span>
                    <span className="font-medium">Yes</span>
                  </div>
                  {course.lessons && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lessons</span>
                      <span className="font-medium">{course.lessons.length}</span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Payment Modal */}
        {showPayment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-bold text-gray-900">Complete Purchase</h2>
                  <p className="text-gray-600 mt-2">Secure payment powered by Stripe</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between">
                    <span>{course.title}</span>
                    <span className="font-bold">${course.price}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full">Pay with Stripe</Button>
                  <Button 
                    variant="ghost" 
                    className="w-full"
                    onClick={() => setShowPayment(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;