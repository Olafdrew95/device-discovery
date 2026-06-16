export interface Gadget {
  id: string;
  title: string;
  description: string;
  price: number;
  category: "Audio" | "Video" | "Gaming" | "Streaming" | "Photography" | "Gadgets";
  image: string;
  specs: {
    label: string;
    value: string;
  }[];
  features: string[];
}

export const GADGETS: Gadget[] = [
  {
    id: "1",
    title: "Pro Lumina Mirrorless",
    description: "Full-frame mirrorless camera with 8K video capabilities and advanced AI autofocus.",
    price: 2499,
    category: "Photography",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/professional-mirrorless-camera-4e79286c-1781631538030.webp",
    specs: [
      { label: "Sensor", value: "45MP Full-Frame" },
      { label: "Video", value: "8K 60fps" },
      { label: "ISO", value: "100-51200" }
    ],
    features: ["Weather-sealed", "Dual card slots", "Eye-tracking AF"]
  },
  {
    id: "2",
    title: "SonicSilence Elite",
    description: "Industry-leading noise cancellation with spatial audio and 40-hour battery life.",
    price: 349,
    category: "Audio",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/noise-cancelling-headphones-c74d8175-1781631511261.webp",
    specs: [
      { label: "Driver", value: "40mm Dynamic" },
      { label: "Battery", value: "40 Hours" },
      { label: "Weight", value: "250g" }
    ],
    features: ["Active Noise Cancelling", "Touch Controls", "Multipoint Connect"]
  },
  {
    id: "3",
    title: "Vortex Mechanical Pro",
    description: "Ultra-responsive mechanical keyboard with hot-swappable switches and per-key RGB.",
    price: 189,
    category: "Gaming",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/rgb-mechanical-keyboard-8cc05856-1781631511499.webp",
    specs: [
      { label: "Switches", value: "Linear Silver" },
      { label: "Polling Rate", value: "8000Hz" },
      { label: "Build", value: "Aluminum Frame" }
    ],
    features: ["N-Key Rollover", "PBT Keycaps", "USB-C Detachable"]
  },
  {
    id: "4",
    title: "StreamMaster 4K",
    description: "Studio-quality USB microphone with selectable polar patterns and zero-latency monitoring.",
    price: 159,
    category: "Streaming",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/streaming-microphone-2d72f440-1781631511382.webp",
    specs: [
      { label: "Sample Rate", value: "192kHz / 24-bit" },
      { label: "Patterns", value: "4 Selectable" },
      { label: "Connection", value: "USB-C" }
    ],
    features: ["Mute Button", "Gain Control", "Headphone Jack"]
  },
  {
    id: "5",
    title: "CinemaPocket Mini",
    description: "Powerful 4K portable projector with built-in battery and smart streaming apps.",
    price: 599,
    category: "Video",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/portable-projector-2eaf3797-1781631511249.webp",
    specs: [
      { label: "Resolution", value: "4K UHD" },
      { label: "Brightness", value: "800 ANSI Lumens" },
      { label: "Battery", value: "3 Hours" }
    ],
    features: ["Auto Keystone", "Harmon Kardon Sound", "Bluetooth In/Out"]
  },
  {
    id: "6",
    title: "SwiftGlide Ultra",
    description: "Lightweight wireless gaming mouse with 26k DPI sensor and 1ms latency.",
    price: 129,
    category: "Gaming",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/wireless-gaming-mouse-17efb8b7-1781631511498.webp",
    specs: [
      { label: "DPI", value: "26,000" },
      { label: "Weight", value: "54g" },
      { label: "Switches", value: "Optical Gen-3" }
    ],
    features: ["PTFE Feet", "RGB Lighting", "USB-C Fast Charge"]
  },
  {
    id: "7",
    title: "AcousticCore X8",
    description: "Reference-grade studio monitors with balanced response and room correction tech.",
    price: 899,
    category: "Audio",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/studio-monitor-speakers-c00b43a8-1781631511372.webp",
    specs: [
      { label: "Freq Response", value: "38Hz - 22kHz" },
      { label: "Power", value: "150W Class D" },
      { label: "Inputs", value: "XLR, TRS, RCA" }
    ],
    features: ["DSP Tuning", "Bi-amplified", "Carbon Fiber Woofer"]
  },
  {
    id: "8",
    title: "NovaLink 4K Pro",
    description: "Ultra-low latency external capture card for 4K60 HDR passthrough and recording.",
    price: 229,
    category: "Streaming",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/video-capture-card-896153d4-1781631513939.webp",
    specs: [
      { label: "Recording", value: "4K 60fps" },
      { label: "Passthrough", value: "4K 144Hz" },
      { label: "Interface", value: "USB 3.2 Gen 2" }
    ],
    features: ["Plug & Play", "VRR Support", "HDR10 Capture"]
  },
  {
    id: "9",
    title: "NexPlay Go",
    description: "High-performance handheld console with 7-inch OLED screen and PC-grade library.",
    price: 649,
    category: "Gaming",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/handheld-console-733dc95d-1781631514792.webp",
    specs: [
      { label: "Display", value: '7" OLED 120Hz' },
      { label: "Storage", value: "1TB NVMe" },
      { label: "Processor", value: "Custom RDNA 3" }
    ],
    features: ["Hall Effect Sticks", "Fast Charging", "Expandable MicroSD"]
  },
  {
    id: "10",
    title: "TitanRing Gen 4",
    description: "Discreet titanium smart ring that tracks sleep, heart rate, and blood oxygen.",
    price: 299,
    category: "Gadgets",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/smart-ring-29a542d6-1781631513135.webp",
    specs: [
      { label: "Material", value: "Aerospace Titanium" },
      { label: "Battery", value: "7 Days" },
      { label: "Sensors", value: "PPG, Temp, Accelerometer" }
    ],
    features: ["50m Waterproof", "Wireless Charging", "No Subscription"]
  },
  {
    id: "11",
    title: "SkyVista Air 3",
    description: "Professional drone with 3-axis gimbal and 1-inch sensor for stunning aerial shots.",
    price: 1299,
    category: "Photography",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/4k-drone-bfe195ad-1781631513750.webp",
    specs: [
      { label: "Range", value: "15km" },
      { label: "Flight Time", value: "45 Mins" },
      { label: "Camera", value: '1" CMOS 4K60' }
    ],
    features: ["Obstacle Avoidance", "ActiveTrack 5.0", "OcuSync 4.0"]
  },
  {
    id: "12",
    title: "VisionReality X",
    description: "Next-gen VR headset with 5K resolution and advanced eye-tracking technology.",
    price: 999,
    category: "Gaming",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/82c4acab-3561-4c70-9988-6f7ff7345aa1/vr-headset-60830564-1781631514372.webp",
    specs: [
      { label: "Resolution", value: "2440x2440 per eye" },
      { label: "Refresh", value: "120Hz" },
      { label: "FOV", value: "110 Degrees" }
    ],
    features: ["Pass-through AR", "Spatial Audio", "Hand Tracking"]
  }
];
