import React from 'react';
import { User, BookOpen, Calendar, Award, Star, Clock } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAuth } from '../contexts/AuthContext';
import { mockAcademies } from '../data/mockData';

const Profile: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const enrolledCourses = mockAcademies
    .flatMap(academy => academy.courses)
    .filter(course => user.purchasedCourses.includes(course.id));

  const getSubscriptionStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-600';
      case 'expired':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="space-y-6">
            {/* Profile Info */}
            <Card>
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                  <p className="text-gray-600">{user.email}</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSubscriptionStatusColor(user.subscriptionStatus)}`}>
                    {user.subscriptionStatus === 'active' ? 'Premium Member' : 
                     user.subscriptionStatus === 'expired' ? 'Subscription Expired' : 'Free Member'}
                  </span>
                </div>
                <Button variant="outline" className="w-full">
                  Edit Profile
                </Button>
              </div>
            </Card>

            {/* Stats */}
            <Card>
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Your Progress</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-orange-500" />
                      <span className="text-sm text-gray-600">Courses Enrolled</span>
                    </div>
                    <span className="font-bold text-gray-900">{enrolledCourses.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-orange-500" />
                      <span className="text-sm text-gray-600">Certificates</span>
                    </div>
                    <span className="font-bold text-gray-900">2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-orange-500" />
                      <span className="text-sm text-gray-600">Hours Learned</span>
                    </div>
                    <span className="font-bold text-gray-900">47</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-orange-500" />
                      <span className="text-sm text-gray-600">Average Rating</span>
                    </div>
                    <span className="font-bold text-gray-900">4.8</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Subscription */}
            {user.subscriptionStatus !== 'active' && (
              <Card className="bg-gradient-to-r from-sky-50 to-blue-50 border-sky-200">
                <div className="text-center space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-900">Upgrade to Premium</h3>
                    <p className="text-sm text-gray-600">
                      Get unlimited access to all courses and premium features
                    </p>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">$25/month</div>
                  <Button className="w-full">
                    Upgrade Now
                  </Button>
                </div>
              </Card>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Enrolled Courses */}
            <Card>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">My Courses</h2>
                  <Button variant="outline" size="sm">
                    Browse More
                  </Button>
                </div>

                {enrolledCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {enrolledCourses.map((course) => (
                      <div key={course.id} className="bg-gray-50 rounded-xl p-4 space-y-3">
                        <img 
                          src={course.image} 
                          alt={course.title}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <div className="space-y-2">
                          <h3 className="font-semibold text-gray-900">{course.title}</h3>
                          <div className="flex items-center justify-between text-sm text-gray-600">
                            <span>Progress: 65%</span>
                            <span>{course.duration}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-orange-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                          </div>
                        </div>
                        <Button size="sm" className="w-full">
                          Continue Learning
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 space-y-4">
                    <BookOpen className="w-16 h-16 text-gray-400 mx-auto" />
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium text-gray-900">No courses enrolled yet</h3>
                      <p className="text-gray-600">Start your learning journey by enrolling in a course</p>
                    </div>
                    <Button>
                      Browse Courses
                    </Button>
                  </div>
                )}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card>
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">Certificate Earned</h3>
                      <p className="text-sm text-gray-600">Completed JavaScript Mastery course</p>
                    </div>
                    <div className="text-sm text-gray-500">2 days ago</div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">Course Started</h3>
                      <p className="text-sm text-gray-600">Enrolled in React Native Development</p>
                    </div>
                    <div className="text-sm text-gray-500">1 week ago</div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">Live Session Attended</h3>
                      <p className="text-sm text-gray-600">Joined Web Dev Q&A Session</p>
                    </div>
                    <div className="text-sm text-gray-500">2 weeks ago</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Achievements */}
            <Card>
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                    <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="font-medium text-gray-900">First Course</h3>
                    <p className="text-sm text-gray-600">Completed your first course</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-xl border border-green-200">
                    <Star className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="font-medium text-gray-900">Top Performer</h3>
                    <p className="text-sm text-gray-600">Scored 95%+ on final exam</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="font-medium text-gray-900">Consistent Learner</h3>
                    <p className="text-sm text-gray-600">Studied 7 days in a row</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;