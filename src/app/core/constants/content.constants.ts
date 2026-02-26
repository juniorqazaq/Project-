import { NavLink, Feature, Project, Testimonial, PricingPlan, FaqItem, Stat, SocialLink } from '../models';

export const NAV_LINKS: NavLink[] = [
    { label: 'Home', href: 'home' },
    { label: 'About', href: 'about' },
    { label: 'Services', href: 'services' },
    { label: 'Portfolio', href: 'portfolio' },
    { label: 'Contact', href: 'contact' },
];

export const FEATURES: Feature[] = [
    {
        icon: 'rocket',
        title: 'Lightning Fast',
        description: 'Optimized for speed and performance, ensuring an instantaneous loading experience across all devices.'
    },
    {
        icon: 'shield-check',
        title: 'Bank-Grade Security',
        description: 'Enterprise-level encryption architectures protecting your data 24/7 with seamless redundancy.'
    },
    {
        icon: 'sparkles',
        title: 'Intuitive Design',
        description: 'Award-winning user interfaces crafted to maximize engagement and minimize cognitive load.'
    },
    {
        icon: 'chart-bar',
        title: 'Real-time Analytics',
        description: 'Actionable insights delivered instantly via customizable dashboards and machine learning models.'
    },
    {
        icon: 'globe-alt',
        title: 'Global Delivery',
        description: 'Edge network deployment guarantees sub-millisecond latency worldwide for international scale.'
    },
    {
        icon: 'phone',
        title: '24/7 Priority Support',
        description: 'Dedicated engineers available around the clock to ensure your operations never experience downtime.'
    }
];

export const PROJECTS: Project[] = [
    {
        id: 1,
        title: 'Fintech Dashboard Redesign',
        category: 'Web',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
        description: 'A complete overhaul of a legacy financial platform resulting in a 40% increase in user retention.'
    },
    {
        id: 2,
        title: 'HealthTrack Mobile App',
        category: 'Mobile',
        image: 'https://images.unsplash.com/photo-1576091160550-2173ff9e5c52?auto=format&fit=crop&q=80&w=800',
        description: 'Cross-platform mobile application for tracking daily wellness metrics with AI-driven insights.'
    },
    {
        id: 3,
        title: 'Aura Brand Identity',
        category: 'Design',
        image: 'https://images.unsplash.com/photo-1600132806608-231446b2e7af?auto=format&fit=crop&q=80&w=800',
        description: 'Comprehensive brand system design including logo, typography, and marketing assets.'
    },
    {
        id: 4,
        title: 'EcoStore E-commerce',
        category: 'Web',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
        description: 'High-conversion sustainable goods marketplace built on a headless commerce architecture.'
    },
    {
        id: 5,
        title: 'Transit Companion App',
        category: 'Mobile',
        image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800',
        description: 'Real-time public transit tracking and route optimization application for urban commuters.'
    },
    {
        id: 6,
        title: 'Nexus UI Kit',
        category: 'Design',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
        description: 'A premium, accessible component library designed for modern enterprise software.'
    }
];

export const TESTIMONIALS: Testimonial[] = [
    {
        name: 'Sarah Jenkins',
        role: 'Product Director',
        company: 'TechFlow Solutions',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        review: 'The team delivered our project ahead of schedule with immaculate code quality. Their proactive approach to problem-solving saved us months of development time.',
        rating: 5
    },
    {
        name: 'Marcus Chen',
        role: 'Founder & CEO',
        company: 'Elevate Startup',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
        review: 'Absolutely stunning design work. They understood our brand vision immediately and translated it into a user experience that has doubled our conversion rate.',
        rating: 5
    },
    {
        name: 'Elena Rodriguez',
        role: 'VP of Engineering',
        company: 'GlobalNet Systems',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
        review: 'The scalable architecture they implemented handled our recent 10x traffic spike without a single dropped request. Incredibly reliable engineering.',
        rating: 5
    },
    {
        name: 'James Wilson',
        role: 'Marketing Head',
        company: 'Creative Edge',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        review: 'A rare combination of technical excellence and creative brilliance. Communication was transparent throughout the entire process.',
        rating: 4
    }
];

export const PRICING_PLANS: PricingPlan[] = [
    {
        name: 'Starter',
        price: 29,
        period: '/month',
        features: [
            'Up to 5 Users',
            'Basic Analytics',
            '24-Hour Support Response',
            'Community Access',
            'Standard Integrations'
        ],
        highlighted: false,
        cta: 'Start Free Trial'
    },
    {
        name: 'Pro',
        price: 79,
        period: '/month',
        features: [
            'Unlimited Users',
            'Advanced Analytics Dashboard',
            '1-Hour Support Response',
            'Custom Domain',
            'Premium Integrations',
            'Priority Feature Updates'
        ],
        highlighted: true,
        cta: 'Get Started with Pro'
    },
    {
        name: 'Enterprise',
        price: 149,
        period: '/month',
        features: [
            'Dedicated Account Manager',
            'Custom Reporting',
            '24/7 Phone Support',
            'SLA Guarantee',
            'Custom API Development',
            'On-Premise Deployment Option'
        ],
        highlighted: false,
        cta: 'Contact Sales'
    }
];

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'How quickly can we get started?',
        answer: 'Once you sign up, our automated onboarding process grants you instant access. For Enterprise clients, we typically complete custom integration planning within 48 hours.',
        open: true
    },
    {
        question: 'Do you offer custom integrations?',
        answer: 'Yes, our Pro and Enterprise plans include access to our flexible API. Our engineering team can also build bespoke integrations to connect with your legacy systems.'
    },
    {
        question: 'What is your refund policy?',
        answer: 'We offer a 30-day money-back guarantee for all new accounts. If you are not completely satisfied, simply contact support within your first month for a full refund.'
    },
    {
        question: 'Is my data secure?',
        answer: 'Security is our top priority. We use AES-256 encryption for data at rest, TLS 1.3 for data in transit, and undergo regular third-party security audits.'
    },
    {
        question: 'Can I switch plans later?',
        answer: 'Absolutely. You can upgrade or downgrade your plan at any time from your account dashboard. Prorated charges or credits act instantly upon switching.'
    },
    {
        question: 'Do you provide training for my team?',
        answer: 'We provide extensive ongoing documentation and video tutorials. Enterprise customers also receive dedicated live training sessions tailored to their specific workflow.'
    }
];

export const STATS: Stat[] = [
    { value: 200, suffix: '+', label: 'Clients Worldwide' },
    { value: 98, suffix: '%', label: 'Client Satisfaction' },
    { value: 15, suffix: 'M+', label: 'Lines of Code' },
    { value: 24, suffix: '/7', label: 'Active Monitoring' }
];

export const SOCIAL_LINKS: SocialLink[] = [
    { icon: 'github', url: '#', label: 'GitHub' },
    { icon: 'twitter', url: '#', label: 'Twitter' },
    { icon: 'linkedin', url: '#', label: 'LinkedIn' },
    { icon: 'instagram', url: '#', label: 'Instagram' }
];
