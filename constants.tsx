

import React from 'react';
import type { BusinessTerm, SwotAnalysis, RoadmapStep, AiGeneratedContent, VcJudge, User } from './types';

export const Logo = ({ className }: { className?: string }) => (
    <div className={`flex items-center space-x-2 ${className}`}>
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <i className="fas fa-cube text-white text-xl"></i>
        </div>
        <span className="text-xl font-bold text-gradient">Biznexus</span>
    </div>
);

export const DUMMY_USER: User = {
    id: "user_12345", // Added a unique ID for storage scoping
    name: "Alex Doe",
    email: "alex.doe@example.com"
};

export const DUMMY_TERMS: BusinessTerm[] = [
  { term: "Equity", definition: "Ownership stake in a company, representing a claim on the company's assets and earnings.", category: "Finance" },
  { term: "ROI (Return on Investment)", definition: "A performance measure used to evaluate the efficiency of an investment or compare the efficiency of a number of different investments.", category: "Finance" },
  { term: "MVP (Minimum Viable Product)", definition: "A version of a new product which allows a team to collect the maximum amount of validated learning about customers with the least effort.", category: "Product" },
  { term: "Bootstrapping", definition: "Building a company from the ground up with nothing but personal savings, and with luck, the cash coming in from the first sales.", category: "Funding" },
  { term: "Venture Capital", definition: "A form of private equity financing that is provided by venture capital firms or funds to startups, early-stage, and emerging companies that have been deemed to have high growth potential.", category: "Funding" },
  { term: "SWOT Analysis", definition: "A strategic planning technique used to help a person or organization identify Strengths, Weaknesses, Opportunities, and Threats related to business competition or project planning.", category: "Strategy" },
];

const DUMMY_SWOT: SwotAnalysis = {
    strengths: ["Innovative technology", "Experienced team", "Strong initial user interest"],
    weaknesses: ["Limited marketing budget", "High competition in the market", "Dependence on a single supplier"],
    opportunities: ["Growing market demand", "Potential for strategic partnerships", "Untapped international markets"],
    threats: ["Upcoming regulatory changes", "Potential for new entrants", "Economic downturn affecting consumer spending"]
};

const DUMMY_ROADMAP: RoadmapStep[] = [
    { step: 1, title: "Phase 1: Market Research", description: "Conduct in-depth analysis of target audience and competitors.", duration: "2 Weeks" },
    { step: 2, title: "Phase 2: MVP Development", description: "Build the core features of the product.", duration: "8 Weeks" },
    { step: 3, title: "Phase 3: Beta Launch", description: "Release to a limited audience and gather feedback.", duration: "4 Weeks" },
    { step: 4, title: "Phase 4: Public Launch & Marketing", description: "Full launch with a comprehensive marketing campaign.", duration: "6 Weeks" }
];

export const DUMMY_AI_CONTENT: AiGeneratedContent = {
    swot: DUMMY_SWOT,
    suggestions: ["Focus on a niche market to reduce initial competition.", "Develop a content marketing strategy to build brand awareness organically."],
    insights: ["The target market is increasingly adopting SaaS solutions.", "AI-driven personalization is a key differentiator in this industry."],
    challenges: ["Customer acquisition cost can be high.", "Maintaining user engagement post-launch."],
    pricing: ["Consider a tiered subscription model (Free, Pro, Enterprise).", "Offer a 14-day free trial to attract users."],
    marketing: ["Utilize social media marketing on LinkedIn and Twitter.", "Partner with industry influencers for product reviews."],
    investment: "Initial seed funding of $50,000 is recommended for MVP development and initial marketing.",
    tools: [
        { name: "Google Analytics", description: "for tracking user behavior.", category: "Analytics" },
        { name: "HubSpot", description: "for CRM and marketing automation.", category: "CRM" },
        { name: "Slack", description: "for team communication.", category: "Productivity" }
    ],
    roadmap: DUMMY_ROADMAP,
    trust: ["Display customer testimonials prominently.", "Offer transparent pricing and a clear privacy policy."],
    presentation: ["Start with a compelling story.", "Use clear visuals and data to back up claims.", "Practice your pitch until it's seamless."],
    mindMap: `
- Core Idea: [User's Idea]
  - Product/Service
    - Key Features
    - Unique Value Proposition
  - Target Market
    - Customer Persona
    - Market Size
  - Marketing & Sales
    - Acquisition Channels
    - Pricing Strategy
  - Operations
    - Team & Skills
    - Key Milestones (Roadmap)
    `
};

export const DUMMY_VC_JUDGES: VcJudge[] = [
    { 
      id: 'roshan', 
      name: "Roshan M", 
      title: "The Numbers Guy", 
      avatar: "https://i.pravatar.cc/150?u=roshan", 
      personality: "Pragmatic and data-driven. He cares about your financial projections, market size, and unit economics. Don't be vague with your numbers." 
    },
    { 
      id: 'shriraj', 
      name: "Shriraj", 
      title: "The Grand Visionary", 
      avatar: "https://i.pravatar.cc/150?u=shriraj", 
      personality: "A futurist who invests in world-changing ideas. He wants to know your 'why'. He'll test the scale of your ambition and the resilience of your mission."
    },
    { 
      id: 'mohit', 
      name: "Mohit", 
      title: "The Customer Champion", 
      avatar: "https://i.pravatar.cc/150?u=mohit", 
      personality: "Obsessed with the user. He wants to see that you deeply understand your customer's pain points. Show him proof of user validation and a solid go-to-market strategy."
    }
];

// Data for the "Inspiration Hub" on the Features Page
export const TRENDING_TOPICS = ["AI in Healthcare", "Sustainable Packaging", "Fintech for Gen Z", "Remote Work Tools"];
export const STARTUP_STAT = { label: "of consumers", value: "88%", description: "say they would buy from a company that advocates for social issues they care about." };
export const FOUNDER_QUOTES = [
    { quote: "The best way to predict the future is to invent it.", author: "Alan Kay" },
    { quote: "Your most unhappy customers are your greatest source of learning.", author: "Bill Gates" },
    { quote: "It’s not about ideas. It’s about making ideas happen.", author: "Scott Belsky" },
];
export const AI_TIPS = [
    "Be specific about your target audience for a more accurate market analysis.",
    "The more detail you provide about your skills, the better the AI can suggest team gaps.",
    "Think big! Don't be afraid to list ambitious revenue goals to see a more robust investment plan."
];