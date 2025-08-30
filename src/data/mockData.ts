import { Academy, User, TechnologyProduct } from '../types';

export const mockUser: User = {
  id: '1',
  email: 'demo@o3itsolutions.com',
  name: 'Demo User',
  isAdmin: false,
  subscriptionStatus: 'none',
  purchasedCourses: []
};

export const mockAdmin: User = {
  id: 'admin',
  email: 'admin@o3itsolutions.com',
  name: 'Admin User',
  isAdmin: true,
  subscriptionStatus: 'active',
  purchasedCourses: []
};

export const mockAcademies: Academy[] = [
  {
    id: '1',
    name: 'Forex Academy',
    description: 'Master the art of foreign exchange trading with expert guidance',
    image: 'https://images.pexels.com/photos/5849567/pexels-photo-5849567.jpeg',
    color: 'from-green-500 to-emerald-600',
    courses: [
      {
        id: '1',
        title: 'Forex Trading Fundamentals',
        description: 'Learn the basics of forex trading, market analysis, and risk management',
        price: 99,
        academyId: '1',
        image: 'https://images.pexels.com/photos/7433829/pexels-photo-7433829.jpeg',
        type: 'video',
        duration: '8 hours',
        requiresSubscription: false,
        lessons: [
          { id: '1', title: 'Introduction to Forex', duration: '45 min', order: 1 },
          { id: '2', title: 'Market Analysis', duration: '60 min', order: 2 }
        ]
      },
      {
        id: '2',
        title: 'Advanced Trading Strategies',
        description: 'Advanced techniques for profitable trading',
        price: 199,
        academyId: '1',
        image: 'https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg',
        type: 'video',
        duration: '12 hours',
        requiresSubscription: true
      }
    ]
  },
  {
    id: '2',
    name: 'Coding Academy',
    description: 'Learn programming languages and software development skills',
    image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg',
    color: 'from-blue-500 to-cyan-600',
    courses: [
      {
        id: '3',
        title: 'JavaScript Mastery',
        description: 'Complete JavaScript course from beginner to advanced',
        price: 149,
        academyId: '2',
        image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg',
        type: 'video',
        duration: '20 hours',
        requiresSubscription: false
      },
      {
        id: '4',
        title: 'Python Programming',
        description: 'Master Python programming for web development and data science',
        price: 129,
        academyId: '2',
        image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
        type: 'ebook',
        requiresSubscription: false
      }
    ]
  },
  {
    id: '3',
    name: 'App Development',
    description: 'Build mobile applications for iOS and Android',
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg',
    color: 'from-purple-500 to-pink-600',
    courses: [
      {
        id: '5',
        title: 'React Native Development',
        description: 'Build cross-platform mobile apps with React Native',
        price: 199,
        academyId: '3',
        image: 'https://images.pexels.com/photos/4050314/pexels-photo-4050314.jpeg',
        type: 'video',
        duration: '15 hours',
        requiresSubscription: true
      }
    ]
  },
  {
    id: '4',
    name: 'Web Development',
    description: 'Create modern, responsive websites and web applications',
    image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg',
    color: 'from-orange-500 to-red-600',
    courses: [
      {
        id: '6',
        title: 'Full-Stack Web Development',
        description: 'Complete web development bootcamp covering front-end and back-end',
        price: 299,
        academyId: '4',
        image: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg',
        type: 'video',
        duration: '30 hours',
        requiresSubscription: false
      },
      {
        id: '7',
        title: 'Live Web Dev Q&A Session',
        description: 'Monthly live session with experienced developers',
        price: 0,
        academyId: '4',
        image: 'https://images.pexels.com/photos/7374/startup-photos.jpg',
        type: 'zoom',
        scheduledDate: '2025-02-15T18:00:00Z',
        maxAttendees: 50,
        currentAttendees: 23,
        requiresSubscription: false,
        zoomLink: 'https://zoom.us/j/demo123456'
      }
    ]
  }
];

export const mockTechnologyProducts: TechnologyProduct[] = [
  {
    id: '1',
    name: 'AI Business Negotiator',
    description: 'Advanced AI tool that provides real-time negotiation suggestions and strategies',
    status: 'coming-soon',
    image: 'https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg',
    features: [
      'Real-time negotiation analysis',
      'Strategic suggestions',
      'Market data integration',
      'Success probability scoring'
    ]
  },
  {
    id: '2',
    name: 'Smart Analytics Dashboard',
    description: 'Comprehensive business analytics and reporting platform',
    status: 'beta',
    image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg',
    features: [
      'Real-time data visualization',
      'Custom report generation',
      'Predictive analytics',
      'Multi-source integration'
    ]
  }
];