import React from 'react';
import { Star, ArrowRight, Zap, Shield, BarChart3, Bot } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { mockTechnologyProducts } from '../data/mockData';

const Technology: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'coming-soon':
        return 'bg-orange-100 text-orange-600';
      case 'beta':
        return 'bg-blue-100 text-blue-600';
      case 'available':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Revolutionary Technology Products
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our cutting-edge AI tools and technology solutions designed to transform 
            your business operations and decision-making processes.
          </p>
        </div>

        {/* Hero Section */}
        <Card className="mb-16 bg-gradient-to-br from-sky-50 via-orange-50 to-red-50 border-orange-200">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl flex items-center justify-center mx-auto">
              <Bot className="w-10 h-10 text-white" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                AI-Powered Business Solutions
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Leverage artificial intelligence to gain competitive advantages, make smarter decisions, 
                and streamline your business processes with our innovative technology stack.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                Get Early Access <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </Card>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {mockTechnologyProducts.map((product) => (
            <Card key={product.id} hover>
              <div className="space-y-6">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(product.status)}`}>
                      {product.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gray-900">{product.name}</h3>
                    <p className="text-gray-600">{product.description}</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Key Features:</h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <Star className="w-4 h-4 text-orange-500 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button className="flex-1">
                      {product.status === 'available' ? 'Get Started' : 'Request Access'}
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Technology Stack */}
        <Card className="mb-16">
          <div className="text-center space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Built with Cutting-Edge Technology
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our solutions leverage the latest in artificial intelligence, machine learning, 
                and cloud computing to deliver unparalleled performance and reliability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-sky-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900">Lightning Fast</h3>
                  <p className="text-gray-600">
                    Real-time processing and instant insights powered by advanced algorithms
                  </p>
                </div>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900">Enterprise Security</h3>
                  <p className="text-gray-600">
                    Bank-level encryption and security protocols to protect your sensitive data
                  </p>
                </div>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-sky-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900">Smart Analytics</h3>
                  <p className="text-gray-600">
                    Advanced data analysis and predictive modeling for informed decision-making
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold">
                Ready to Transform Your Business?
              </h2>
              <p className="text-orange-100 max-w-2xl mx-auto">
                Join the waitlist for our upcoming AI tools and be among the first to experience 
                the future of business technology.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                Join Waitlist
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-orange-600">
                Contact Sales
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Technology;