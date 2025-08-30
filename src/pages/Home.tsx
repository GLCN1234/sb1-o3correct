import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code, TrendingUp, Smartphone, Users, Award, Star } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { mockTechnologyProducts } from '../data/mockData';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-50 via-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                Empowering Your Future with
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent"> Technology</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                O3 IT Solutions combines cutting-edge technology products with comprehensive educational platforms 
                to help businesses and individuals thrive in the digital age.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/academies">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Academies <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/technology">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  View Technology Products
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">500+</div>
                <div className="text-gray-600">Students Enrolled</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-sky-600">4</div>
                <div className="text-gray-600">Specialized Academies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">95%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-sky-600">24/7</div>
                <div className="text-gray-600">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Choose O3 IT Solutions?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive solutions that bridge the gap between technology and education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert-Led Courses</h3>
              <p className="text-gray-600">
                Learn from industry professionals with real-world experience in trading, coding, and development.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-sky-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Cutting-Edge Technology</h3>
              <p className="text-gray-600">
                Access innovative AI tools and technology products designed to enhance your business capabilities.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Support</h3>
              <p className="text-gray-600">
                Join a vibrant community of learners and professionals who support each other's growth.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-sky-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Proven Results</h3>
              <p className="text-gray-600">
                Our graduates consistently achieve success in their chosen fields with our comprehensive training.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mobile-First Learning</h3>
              <p className="text-gray-600">
                Access your courses anytime, anywhere with our responsive platform optimized for all devices.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-sky-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Certification Programs</h3>
              <p className="text-gray-600">
                Earn recognized certifications that boost your career prospects and validate your skills.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Technology Products Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Innovation in Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our cutting-edge AI tools and technology products designed to revolutionize your business
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mockTechnologyProducts.map((product) => (
              <Card key={product.id} hover>
                <div className="flex flex-col md:flex-row gap-6">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full md:w-48 h-48 object-cover rounded-xl"
                  />
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.status === 'coming-soon' ? 'bg-orange-100 text-orange-600' :
                        product.status === 'beta' ? 'bg-blue-100 text-blue-600' :
                        'bg-green-100 text-green-600'
                      }`}>
                        {product.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-600">{product.description}</p>
                    <ul className="space-y-1">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <Star className="w-4 h-4 text-orange-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/technology">
              <Button variant="outline" size="lg">
                View All Technology Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Join thousands of successful students and businesses who have chosen O3 IT Solutions 
            for their technology and education needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button variant="secondary" size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                Get Started Today
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-orange-600">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;