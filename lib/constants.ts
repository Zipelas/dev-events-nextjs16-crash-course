export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: string;
  price: number;
  capacity: number;
  organizer: string;
  tags: string[];
}

export const events: Event[] = [
  {
    id: '1',
    title: 'React Summit 2025',
    description:
      'The biggest React conference bringing together developers from around the world to share the latest in React ecosystem, performance optimization, and cutting-edge development practices.',
    date: '2025-06-15',
    time: '09:00',
    location: 'Amsterdam, Netherlands',
    image: '/images/react-summit.jpg',
    category: 'Conference',
    price: 599,
    capacity: 1500,
    organizer: 'GitNation',
    tags: ['React', 'JavaScript', 'Frontend', 'Performance'],
  },
  {
    id: '2',
    title: 'AI/ML Developers Hackathon',
    description:
      '48-hour intensive hackathon focused on building innovative AI and machine learning solutions. Teams will compete to create the most impactful AI applications using modern frameworks.',
    date: '2025-03-22',
    time: '18:00',
    location: 'San Francisco, CA',
    image: '/images/ai-hackathon.jpg',
    category: 'Hackathon',
    price: 75,
    capacity: 200,
    organizer: 'TechCrunch',
    tags: ['AI', 'Machine Learning', 'Python', 'TensorFlow', 'Competition'],
  },
  {
    id: '3',
    title: 'Next.js Developer Meetup',
    description:
      'Monthly meetup for Next.js enthusiasts to discuss the latest features, best practices, and share real-world project experiences. Featuring talks on App Router and Server Components.',
    date: '2025-02-28',
    time: '19:00',
    location: 'London, UK',
    image: '/images/nextjs-meetup.jpg',
    category: 'Meetup',
    price: 0,
    capacity: 80,
    organizer: 'Next.js London',
    tags: ['Next.js', 'React', 'Full-stack', 'SSR', 'Vercel'],
  },
  {
    id: '4',
    title: 'DevOps World Conference',
    description:
      'Leading conference for DevOps professionals covering CI/CD, cloud infrastructure, containerization, and modern deployment strategies. Learn from industry experts and network with peers.',
    date: '2025-05-10',
    time: '08:30',
    location: 'Austin, TX',
    image: '/images/devops-world.jpg',
    category: 'Conference',
    price: 899,
    capacity: 2000,
    organizer: 'CloudBees',
    tags: ['DevOps', 'CI/CD', 'Docker', 'Kubernetes', 'Cloud'],
  },
  {
    id: '5',
    title: 'Mobile App Development Workshop',
    description:
      'Hands-on workshop covering React Native and Flutter development. Build cross-platform mobile apps from scratch while learning best practices for performance and user experience.',
    date: '2025-04-05',
    time: '10:00',
    location: 'Seattle, WA',
    image: '/images/mobile-workshop.jpg',
    category: 'Workshop',
    price: 199,
    capacity: 50,
    organizer: 'Mobile Dev Academy',
    tags: ['React Native', 'Flutter', 'Mobile', 'Cross-platform', 'Hands-on'],
  },
  {
    id: '6',
    title: 'Web3 & Blockchain Developers Summit',
    description:
      'Explore the future of decentralized applications, smart contracts, and blockchain technology. Learn about DeFi, NFTs, and Web3 development frameworks from industry pioneers.',
    date: '2025-07-20',
    time: '09:30',
    location: 'Miami, FL',
    image: '/images/web3-summit.jpg',
    category: 'Conference',
    price: 799,
    capacity: 800,
    organizer: 'Blockchain Association',
    tags: ['Web3', 'Blockchain', 'Solidity', 'DeFi', 'Smart Contracts'],
  },
  {
    id: '7',
    title: 'JavaScript Testing Masterclass',
    description:
      'Deep dive into modern JavaScript testing strategies including unit testing, integration testing, and E2E testing with Jest, Testing Library, Cypress, and Playwright.',
    date: '2025-03-15',
    time: '13:00',
    location: 'Online',
    image: '/images/js-testing.jpg',
    category: 'Workshop',
    price: 149,
    capacity: 100,
    organizer: 'Testing JS',
    tags: ['JavaScript', 'Testing', 'Jest', 'Cypress', 'Quality Assurance'],
  },
  {
    id: '8',
    title: 'Open Source Contributors Meetup',
    description:
      'Monthly gathering for open source enthusiasts to discuss contributions, find projects to collaborate on, and learn about maintaining successful open source projects.',
    date: '2025-02-15',
    time: '18:30',
    location: 'Berlin, Germany',
    image: '/images/opensource-meetup.jpg',
    category: 'Meetup',
    price: 0,
    capacity: 60,
    organizer: 'Open Source Berlin',
    tags: ['Open Source', 'GitHub', 'Collaboration', 'Community', 'Git'],
  },
  {
    id: '9',
    title: 'TypeScript Advanced Patterns Workshop',
    description:
      'Advanced TypeScript workshop covering complex type patterns, generics, conditional types, and building type-safe APIs. Perfect for developers wanting to master TypeScript.',
    date: '2025-04-18',
    time: '09:00',
    location: 'New York, NY',
    image: '/images/typescript-workshop.jpg',
    category: 'Workshop',
    price: 299,
    capacity: 40,
    organizer: 'Type Masters',
    tags: ['TypeScript', 'Advanced', 'Type Safety', 'Generics', 'Patterns'],
  },
  {
    id: '10',
    title: 'Cloud Native Development Conference',
    description:
      'Conference focused on cloud-native technologies, microservices architecture, and serverless computing. Learn about modern deployment strategies and scalable application design.',
    date: '2025-08-12',
    time: '08:00',
    location: 'Portland, OR',
    image: '/images/cloud-native.jpg',
    category: 'Conference',
    price: 699,
    capacity: 1200,
    organizer: 'CNCF',
    tags: [
      'Cloud Native',
      'Microservices',
      'Serverless',
      'Kubernetes',
      'Architecture',
    ],
  },
];
