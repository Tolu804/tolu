export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  reviews: Array<{
    id: number;
    user: string;
    rating: number;
    comment: string;
    date: string;
  }>;
  specs: Record<string, string>;
  stock: number;
  features: string[];
}

export const products: Product[] = [
  // New Gaming and Tech Products
  {
    id: 1,
    name: "Smart Watch Pro X",
    price: 299.99,
    description: "Next-generation smartwatch with advanced health monitoring, 4G connectivity, and a stunning AMOLED display. Track your fitness, receive notifications, and stay connected in style.",
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600",
    rating: 4.8,
    stock: 50,
    features: [
      "AMOLED 1.4\" display",
      "Heart rate & ECG monitoring",
      "GPS & 4G connectivity",
      "5 days battery life",
      "Water resistant 5ATM"
    ],
    reviews: [
      {
        id: 1,
        user: "Sarah T.",
        rating: 5,
        comment: "Amazing battery life and the health features are incredibly accurate!",
        date: "2025-07-15"
      },
      {
        id: 2,
        user: "Michael R.",
        rating: 4,
        comment: "Great smartwatch, but the learning curve is a bit steep.",
        date: "2025-07-10"
      }
    ],
    specs: {
      display: "1.4\" AMOLED (460x460)",
      processor: "Dual-core 1.2GHz",
      memory: "2GB RAM, 16GB Storage",
      battery: "420mAh Li-ion",
      connectivity: "Bluetooth 5.0, WiFi, 4G LTE"
    }
  },
  {
    id: 2,
    name: "Noise-Cancelling Earbuds Pro",
    price: 199.99,
    description: "Premium wireless earbuds with active noise cancellation, crystal-clear sound quality, and long battery life. Perfect for music lovers and professionals on the go.",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600",
    rating: 4.7,
    stock: 75,
    features: [
      "Active Noise Cancellation",
      "Transparency mode",
      "30-hour battery life",
      "Custom EQ settings",
      "Touch controls"
    ],
    reviews: [
      {
        id: 1,
        user: "James L.",
        rating: 5,
        comment: "Sound quality is exceptional and ANC works perfectly!",
        date: "2025-08-01"
      }
    ],
    specs: {
      driver: "11mm dynamic",
      battery: "8 hours (ANC on)",
      charging: "USB-C & Wireless",
      waterResistance: "IPX4",
      weight: "5.6g per earbud"
    }
  },
  {
    id: 3,
    name: "Ultra HD 4K Drone",
    price: 799.99,
    description: "Professional-grade drone with 4K camera, advanced stabilization, and intelligent flight modes. Perfect for aerial photography and videography.",
    category: "Cameras",
    image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=600",
    rating: 4.9,
    stock: 30,
    features: [
      "4K/60fps camera",
      "3-axis gimbal",
      "30-min flight time",
      "10km range",
      "Obstacle avoidance"
    ],
    reviews: [
      {
        id: 1,
        user: "Emily W.",
        rating: 5,
        comment: "Amazing camera quality and incredibly stable flight!",
        date: "2025-07-28"
      }
    ],
    specs: {
      camera: "4K/60fps, 1/2.3\" CMOS",
      range: "10km max",
      flightTime: "30 minutes",
      weight: "570g",
      maxSpeed: "72 km/h"
    }
  },
  {
    id: 4,
    name: "Gaming Laptop Elite",
    price: 1499.99,
    description: "High-performance gaming laptop featuring the latest GPU and CPU technology, with a high refresh rate display and RGB keyboard.",
    category: "Computers",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600",
    rating: 4.8,
    stock: 40,
    features: [
      "RTX 4060 8GB GPU",
      "165Hz QHD Display",
      "32GB DDR5 RAM",
      "1TB NVMe SSD",
      "RGB Mechanical Keyboard"
    ],
    reviews: [
      {
        id: 1,
        user: "Alex K.",
        rating: 5,
        comment: "Incredible performance for both gaming and content creation!",
        date: "2025-08-05"
      }
    ],
    specs: {
      processor: "Intel i9-13900H",
      gpu: "NVIDIA RTX 4060 8GB",
      memory: "32GB DDR5-4800",
      storage: "1TB NVMe SSD",
      display: "15.6\" QHD 165Hz"
    }
  },
  {
    id: 5,
    name: "Smart Home Hub Pro",
    price: 249.99,
    description: "Central smart home controller with voice control, automation capabilities, and compatibility with major smart home devices.",
    category: "Smart Home",
    image: "https://images.unsplash.com/photo-1558089687-db5ff4d84206?auto=format&fit=crop&w=600",
    rating: 4.6,
    stock: 60,
    features: [
      "Voice control",
      "Multi-device compatibility",
      "Advanced automation",
      "Energy monitoring",
      "Security integration"
    ],
    reviews: [
      {
        id: 1,
        user: "Rachel M.",
        rating: 5,
        comment: "Transformed my home into a smart paradise!",
        date: "2025-07-22"
      }
    ],
    specs: {
      processor: "Quad-core 2.0GHz",
      memory: "4GB RAM",
      storage: "32GB eMMC",
      connectivity: "WiFi 6, Bluetooth 5.0",
      powerInput: "100-240V AC"
    }
  },
  {
    id: 6,
    name: "Professional Streaming Kit",
    price: 399.99,
    description: "Complete streaming setup including 4K webcam, professional microphone, ring light, and capture card. Perfect for content creators and streamers.",
    category: "Streaming",
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=600",
    rating: 4.8,
    stock: 35,
    features: [
      "4K/60fps webcam",
      "Studio-quality microphone",
      "18\" LED ring light",
      "4K capture card",
      "Mounting accessories"
    ],
    reviews: [
      {
        id: 1,
        user: "Chris P.",
        rating: 5,
        comment: "Professional quality streaming setup, worth every penny!",
        date: "2025-08-03"
      }
    ],
    specs: {
      webcam: "4K/60fps, Sony sensor",
      microphone: "48kHz/24-bit",
      ringLight: "18\" 3200K-5600K",
      captureCard: "4K/60fps passthrough",
      compatibility: "PC/Mac/Console"
    }
  }
];
