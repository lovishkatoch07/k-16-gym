/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Testimonial, Facility, MembershipPlan, WhyChooseItem, GalleryItem } from "./types";

export const GOOGLE_RATING = {
  stars: 4.0,
  reviewsCount: "295+ Reviews",
  source: "Google Reviews"
};

export const INSTAGRAM_HANDLE = "k16gym_spa";
export const FACEBOOK_HANDLE = "k16gym_spa";
export const gymPhoneNumber = "+91 97960 12394"; // Direct K16 helpline
export const GYM_LOCATION = {
  address: "87-B.C. Road Rehari Chungi, Near J&K Bank, Jammu, Jammu & Kashmir 180005",
  mapEmbedUrl: "https://www.google.com/maps?q=PVV6%2B33+Jammu&z=17&output=embed", // Google Maps Embed based on maps code PVV6+33 Jammu
  gmapsLink: "https://www.google.com/maps/search/?api=1&query=87-B.C.+Road+Rehari+Chungi+Near+J%26K+Bank+Jammu+Kashmir+180005",
  openingHours: [
    { day: "Open Daily", hours: "05:00 AM - 10:00 PM" }
  ]
};

export const membershipPlans: MembershipPlan[] = [
  {
    id: "strength-training",
    name: "Strength Plan",
    price: 800,
    period: "month",
    badge: "Popular Value",
    features: [
      "Full access to Heavy Weight area",
      "Custom free-weights training setup",
      "Essential gym accessories & safety belts",
      "Central air-conditioned comfort",
      "Hot & Cold RO Purified Water",
      "Pristine hygienic floors & restrooms",
      "Beginner-friendly basic guidance",
      "No hidden maintenance fees"
    ],
    recommended: false
  },
  {
    id: "cardio-training",
    name: "Cardio Plan",
    price: 1500,
    period: "month",
    badge: "Premium Elite",
    features: [
      "ALL Strength Plan benefits included",
      "Unlimited access to High-End Cardio Zone",
      "Premium Treadmills & Cross Trainers",
      "Interactive digital interface on cardio machines",
      "Priority assistance from motivating trainers",
      "Personal locker accessibility",
      "Flexible workout hours slots",
      "Complementary fitness body analysis"
    ],
    recommended: true
  }
];

export const facilities: Facility[] = [
  {
    id: "modern-equipment",
    title: "Modern Fitness Equipment",
    description: "Train using quality machines and equipment suitable for all fitness levels.",
    iconName: "Dumbbell"
  },
  {
    id: "expert-trainers",
    title: "Experienced Trainers",
    description: "Get guidance and support from dedicated fitness professionals.",
    iconName: "ShieldCheck"
  },
  {
    id: "gym-spa",
    title: "Gym & Spa Facility",
    description: "A combination of fitness and wellness services under one roof.",
    iconName: "Flame"
  },
  {
    id: "personal-assistance",
    title: "Personal Assistance",
    description: "Receive support and guidance throughout your fitness journey.",
    iconName: "Sparkles"
  },
  {
    id: "comfortable-env",
    title: "Comfortable Environment",
    description: "A welcoming atmosphere for both beginners and experienced members.",
    iconName: "Wind"
  },
  {
    id: "prime-location",
    title: "Prime Location",
    description: "Conveniently located near J&K Bank at Rehari Chungi, Jammu.",
    iconName: "Droplet"
  }
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    id: "reviews",
    title: "295+ Reviews",
    description: "Widely reviewed and recommended by our local active members in Jammu.",
    iconName: "Sparkles",
    accentText: "Active Community"
  },
  {
    id: "rating",
    title: "4.0 Star Rating",
    description: "Highly rated fitness destination with standard safety and coaching procedures.",
    iconName: "CheckCircle2",
    accentText: "Top Rated"
  },
  {
    id: "trainers",
    title: "Experienced Trainers",
    description: "Get guidance and support from dedicated fitness professionals.",
    iconName: "Users",
    accentText: "Expert Mentors"
  },
  {
    id: "spa-facility",
    title: "Gym & Spa Facility",
    description: "A combination of fitness and wellness services under one roof.",
    iconName: "Flame",
    accentText: "Wellness First"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "review-1",
    author: "Abhijeet Sharma",
    role: "Gym Member",
    rating: 4,
    text: "Nice gym. You get personal assistance for your gym routine and every machine is available.",
    date: "2 months ago",
    isGoogleReview: true
  },
  {
    id: "review-2",
    author: "Diya Gupta",
    role: "Regular Lifter",
    rating: 5,
    text: "This gym is pretty good even for girls who are shy. The environment is comfortable and welcoming.",
    date: "1 month ago",
    isGoogleReview: true
  },
  {
    id: "review-3",
    author: "Ishan Shaurya",
    role: "Strength Trainer",
    rating: 5,
    text: "Second best gym in Jammu. Fully air-conditioned and all trainers are very supportive.",
    date: "3 weeks ago",
    isGoogleReview: true
  },
  {
    id: "review-4",
    author: "Member Review",
    role: "Verified Member",
    rating: 4,
    text: "Best services at reasonable rates.",
    date: "4 months ago",
    isGoogleReview: true
  },
  {
    id: "review-5",
    author: "Member Review",
    role: "Verified Member",
    rating: 4,
    text: "Well-adjusted space and convenient location.",
    date: "3 months ago",
    isGoogleReview: true
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
    category: "Gym Equipment",
    title: "Modern Training Equipment",
    caption: "Pristine commercial biomechanical machines engineered for effective muscle stimulation."
  },
  {
    id: "gal-2",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    category: "Training Sessions",
    title: "Focused Workouts",
    caption: "Guided fitness sessions structured by professional mentors to keep your pacing perfect."
  },
  {
    id: "gal-3",
    imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop",
    category: "Fitness Environment",
    title: "Comfortable Training Space",
    caption: "Welcoming and clean fitness zone designed for both beginners and experienced lifters."
  },
  {
    id: "gal-4",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    category: "Workout Areas",
    title: "Dedicated Workout Zone",
    caption: "Heavy resistance platforms and organized barbell racks for safe strength training."
  },
  {
    id: "gal-5",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    category: "Spa Facilities",
    title: "Premium Wellness Spa",
    caption: "Relaxing wellness treatment chambers to aid active muscular recovery and rejuvenation."
  },
  {
    id: "gal-6",
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop",
    category: "Spa Facilities",
    title: "Steam & Hydration Nodes",
    caption: "State of the art steam wellness amenities available directly under one roof."
  }
];

export const mockCounters = [
  { value: "4.0 ★", label: "Google Rating", sub: "295+ reviews verified" },
  { value: "₹800", label: "Starting Plan", sub: "Premium Gym & Spa in Jammu" },
  { value: "100%", label: "Gym & Spa", sub: "Unisex wellness space" },
  { value: "05 AM", label: "Early Access", sub: "Work out in your preferred slot" }
];
