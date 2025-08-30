export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isAdmin: boolean;
  subscriptionStatus: 'none' | 'active' | 'expired';
  subscriptionEnd?: string;
  purchasedCourses: string[];
}

export interface Academy {
  id: string;
  name: string;
  description: string;
  image: string;
  color: string;
  courses: Course[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  academyId: string;
  image: string;
  type: 'video' | 'ebook' | 'zoom';
  duration?: string;
  lessons?: Lesson[];
  requiresSubscription: boolean;
  zoomLink?: string;
  scheduledDate?: string;
  maxAttendees?: number;
  currentAttendees?: number;
}

export interface Lesson {
  id: string;
  title: string;
  videoUrl?: string;
  content?: string;
  duration: string;
  order: number;
}

export interface TechnologyProduct {
  id: string;
  name: string;
  description: string;
  status: 'coming-soon' | 'beta' | 'available';
  image: string;
  features: string[];
}