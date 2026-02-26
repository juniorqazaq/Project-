export interface NavLink {
    label: string;
    href: string;
}

export interface Feature {
    icon: string;
    title: string;
    description: string;
}

export interface Project {
    id: number;
    title: string;
    category: string;
    image: string;
    description: string;
}

export interface Testimonial {
    name: string;
    role: string;
    company: string;
    avatar: string;
    review: string;
    rating: number;
}

export interface PricingPlan {
    name: string;
    price: number;
    period: string;
    features: string[];
    highlighted: boolean;
    cta: string;
}

export interface FaqItem {
    question: string;
    answer: string;
    open?: boolean;
}

export interface Stat {
    value: number;
    suffix: string;
    label: string;
}

export interface SocialLink {
    icon: string;
    url: string;
    label: string;
}
