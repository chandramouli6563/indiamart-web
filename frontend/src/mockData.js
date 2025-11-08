// Mock data for IndiaMART B2B Clone

export const categories = [
  { id: 1, name: 'Electronics & Electrical', icon: 'Zap', productCount: '2.5M+', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=300' },
  { id: 2, name: 'Industrial Machinery', icon: 'Cog', productCount: '1.8M+', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300' },
  { id: 3, name: 'Agriculture & Farming', icon: 'Wheat', productCount: '950K+', image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=300' },
  { id: 4, name: 'Textiles & Apparel', icon: 'Shirt', productCount: '1.2M+', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300' },
  { id: 5, name: 'Building Materials', icon: 'Building', productCount: '780K+', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=300' },
  { id: 6, name: 'Chemicals & Minerals', icon: 'Beaker', productCount: '640K+', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=300' },
  { id: 7, name: 'Packaging Materials', icon: 'Package', productCount: '520K+', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=300' },
  { id: 8, name: 'Office Supplies', icon: 'Briefcase', productCount: '890K+', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=300' }
];

export const products = [
  {
    id: 1,
    name: 'Industrial CNC Milling Machine',
    price: 450000,
    unit: 'Unit',
    minOrder: 1,
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400',
    category: 'Industrial Machinery',
    supplier: {
      name: 'Precision Tools Pvt Ltd',
      location: 'Mumbai, Maharashtra',
      verified: true,
      rating: 4.5,
      yearsInBusiness: 8
    },
    description: 'High precision CNC milling machine for industrial manufacturing. 3-axis control, automatic tool changer.',
    specifications: {
      'Working Area': '1200 x 600 x 500 mm',
      'Spindle Speed': '8000 RPM',
      'Power': '7.5 KW',
      'Weight': '2500 Kg'
    }
  },
  {
    id: 2,
    name: 'Solar Panel 550W Monocrystalline',
    price: 12500,
    unit: 'Piece',
    minOrder: 10,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400',
    category: 'Electronics & Electrical',
    supplier: {
      name: 'GreenTech Solar Solutions',
      location: 'Pune, Maharashtra',
      verified: true,
      rating: 4.7,
      yearsInBusiness: 5
    },
    description: 'High efficiency monocrystalline solar panels with 25-year warranty. Perfect for commercial installations.',
    specifications: {
      'Power Output': '550W',
      'Efficiency': '21.5%',
      'Dimensions': '2278 x 1134 x 35 mm',
      'Weight': '28.5 Kg'
    }
  },
  {
    id: 3,
    name: 'Organic Cotton Fabric Roll',
    price: 850,
    unit: 'Meter',
    minOrder: 100,
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400',
    category: 'Textiles & Apparel',
    supplier: {
      name: 'Natural Textiles India',
      location: 'Coimbatore, Tamil Nadu',
      verified: true,
      rating: 4.3,
      yearsInBusiness: 12
    },
    description: '100% organic cotton fabric, GOTS certified. Ideal for apparel manufacturing.',
    specifications: {
      'Material': '100% Organic Cotton',
      'Width': '60 inches',
      'GSM': '180',
      'Certification': 'GOTS Certified'
    }
  },
  {
    id: 4,
    name: 'Automatic Drip Irrigation System',
    price: 35000,
    unit: 'Set',
    minOrder: 1,
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400',
    category: 'Agriculture & Farming',
    supplier: {
      name: 'AgriTech Innovations',
      location: 'Nashik, Maharashtra',
      verified: true,
      rating: 4.6,
      yearsInBusiness: 6
    },
    description: 'Complete drip irrigation system for up to 1 acre. Includes pump, filters, and drippers.',
    specifications: {
      'Coverage': '1 Acre',
      'Flow Rate': '4 LPH per dripper',
      'Pump Power': '1 HP',
      'Warranty': '2 Years'
    }
  },
  {
    id: 5,
    name: 'Cement - OPC 53 Grade',
    price: 385,
    unit: 'Bag (50 Kg)',
    minOrder: 100,
    image: 'https://images.unsplash.com/photo-1590675106131-85251332cd97?w=400',
    category: 'Building Materials',
    supplier: {
      name: 'BuildPro Cement Mills',
      location: 'Rajasthan',
      verified: true,
      rating: 4.4,
      yearsInBusiness: 15
    },
    description: 'High-grade OPC 53 cement for construction projects. ISI certified.',
    specifications: {
      'Grade': 'OPC 53',
      'Pack Size': '50 Kg',
      'Compressive Strength': '53 MPa',
      'Certification': 'ISI Certified'
    }
  },
  {
    id: 6,
    name: 'Industrial Packaging Corrugated Boxes',
    price: 45,
    unit: 'Piece',
    minOrder: 500,
    image: 'https://images.unsplash.com/photo-1586167544283-57ea9f8a8d06?w=400',
    category: 'Packaging Materials',
    supplier: {
      name: 'PackWell Industries',
      location: 'Delhi',
      verified: true,
      rating: 4.2,
      yearsInBusiness: 10
    },
    description: 'Heavy-duty corrugated boxes for industrial packaging. 5-ply construction.',
    specifications: {
      'Size': '18 x 12 x 10 inches',
      'Ply': '5-Ply',
      'Material': 'Kraft Paper',
      'Load Capacity': '25 Kg'
    }
  },
  {
    id: 7,
    name: 'LED Street Light 120W',
    price: 3500,
    unit: 'Piece',
    minOrder: 20,
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=400',
    category: 'Electronics & Electrical',
    supplier: {
      name: 'Lumina LED Technologies',
      location: 'Bangalore, Karnataka',
      verified: true,
      rating: 4.8,
      yearsInBusiness: 7
    },
    description: 'Energy-efficient LED street light with IP67 rating. 50,000 hours lifespan.',
    specifications: {
      'Power': '120W',
      'Lumens': '15600 lm',
      'IP Rating': 'IP67',
      'Warranty': '3 Years'
    }
  },
  {
    id: 8,
    name: 'Hydraulic Press Machine 100 Ton',
    price: 850000,
    unit: 'Unit',
    minOrder: 1,
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400',
    category: 'Industrial Machinery',
    supplier: {
      name: 'HeavyMech Industries',
      location: 'Ahmedabad, Gujarat',
      verified: true,
      rating: 4.5,
      yearsInBusiness: 20
    },
    description: '100-ton hydraulic press for metal forming and stamping operations.',
    specifications: {
      'Capacity': '100 Ton',
      'Stroke Length': '500 mm',
      'Table Size': '1000 x 800 mm',
      'Motor Power': '15 HP'
    }
  }
];

export const suppliers = [
  {
    id: 1,
    name: 'Precision Tools Pvt Ltd',
    location: 'Mumbai, Maharashtra',
    category: 'Industrial Machinery',
    verified: true,
    rating: 4.5,
    responseRate: '98%',
    products: 145,
    logo: 'https://ui-avatars.com/api/?name=Precision+Tools&background=2E3192&color=fff'
  },
  {
    id: 2,
    name: 'GreenTech Solar Solutions',
    location: 'Pune, Maharashtra',
    category: 'Electronics & Electrical',
    verified: true,
    rating: 4.7,
    responseRate: '99%',
    products: 89,
    logo: 'https://ui-avatars.com/api/?name=GreenTech+Solar&background=00A699&color=fff'
  },
  {
    id: 3,
    name: 'Natural Textiles India',
    location: 'Coimbatore, Tamil Nadu',
    category: 'Textiles & Apparel',
    verified: true,
    rating: 4.3,
    responseRate: '95%',
    products: 256,
    logo: 'https://ui-avatars.com/api/?name=Natural+Textiles&background=FF6F00&color=fff'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    company: 'Kumar Electronics Ltd',
    image: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=2E3192&color=fff',
    text: 'Found reliable suppliers for our manufacturing needs. The RFQ feature helped us get competitive quotes quickly.',
    rating: 5
  },
  {
    id: 2,
    name: 'Priya Sharma',
    company: 'Sharma Textiles',
    image: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=00A699&color=fff',
    text: 'Excellent platform for B2B sourcing. Verified suppliers and quality products. Highly recommend!',
    rating: 5
  },
  {
    id: 3,
    name: 'Amit Patel',
    company: 'BuildPro Construction',
    image: 'https://ui-avatars.com/api/?name=Amit+Patel&background=FF6F00&color=fff',
    text: 'Best B2B platform for construction materials. Timely delivery and competitive pricing.',
    rating: 5
  }
];

export const orders = [
  {
    id: 'ORD-2024-001',
    date: '2024-01-15',
    product: 'Industrial CNC Milling Machine',
    quantity: 1,
    amount: 450000,
    status: 'Delivered',
    supplier: 'Precision Tools Pvt Ltd'
  },
  {
    id: 'ORD-2024-002',
    date: '2024-01-18',
    product: 'Solar Panel 550W Monocrystalline',
    quantity: 50,
    amount: 625000,
    status: 'In Transit',
    supplier: 'GreenTech Solar Solutions'
  },
  {
    id: 'ORD-2024-003',
    date: '2024-01-20',
    product: 'Organic Cotton Fabric Roll',
    quantity: 500,
    amount: 425000,
    status: 'Processing',
    supplier: 'Natural Textiles India'
  }
];

export const rfqRequests = [
  {
    id: 'RFQ-2024-001',
    product: 'Industrial CNC Milling Machine',
    quantity: 2,
    date: '2024-01-22',
    status: 'Pending',
    quotesReceived: 3
  },
  {
    id: 'RFQ-2024-002',
    product: 'LED Street Light 120W',
    quantity: 100,
    date: '2024-01-21',
    status: 'Received',
    quotesReceived: 5
  }
];