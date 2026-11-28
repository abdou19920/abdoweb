export const institutions = [
  "Tunis El Manar University",
  "University of Sousse",
  "University of Sfax",
  "University of Monastir",
  "University of Tunis",
  "University of Carthage",
];

export const amenities = [
  "Wi-Fi", "Air conditioning", "Furnished", "Parking", "Laundry",
  "Kitchen", "Study desk", "Security", "Balcony", "Private bathroom",
];

export const propertiesSeed = [
  {
    id: 1, title: "Modern studio near Tunis El Manar", city: "Tunis", neighborhood: "El Menzah", address: "Rue 20 Mars, near Tunis El Manar University",
    price: 650, type: "Studio", rooms: 1, bathrooms: 1, institution: "Tunis El Manar University", distance: 0.8,
    status: "Available", ownerId: "owner-demo", ownerName: "Sara Ben Ammar", ownerPhone: "+216 22 55 12 34",
    amenities: ["Wi-Fi", "Furnished", "Air conditioning", "Study desk", "Private bathroom"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
    images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=85"],
    description: "A bright, fully furnished studio in a quiet residential neighborhood, perfectly suited for focused student life. Cafés, supermarkets and university transport stops are only a short walk away.",
  },
  {
    id: 2, title: "Sunny shared apartment", city: "Sousse", neighborhood: "Khezama", address: "Avenue Mohamed Karoui, Khezama",
    price: 520, type: "Shared room", rooms: 3, bathrooms: 2, institution: "University of Sousse", distance: 1.2,
    status: "Available", ownerId: "owner-demo", ownerName: "Sara Ben Ammar", ownerPhone: "+216 22 55 12 34",
    amenities: ["Wi-Fi", "Furnished", "Laundry", "Kitchen", "Balcony"],
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=85",
    images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=85"],
    description: "Comfortable student apartment with generous natural light, two modern bathrooms and a shared kitchen. Ideal for students attending the University of Sousse.",
  },
  {
    id: 3, title: "Elegant apartment with campus views", city: "Sfax", neighborhood: "Route de Tunis", address: "Route de Tunis, Sfax Centre",
    price: 780, type: "Apartment", rooms: 2, bathrooms: 1, institution: "University of Sfax", distance: 2.4,
    status: "Available", ownerId: "owner-demo", ownerName: "Sara Ben Ammar", ownerPhone: "+216 22 55 12 34",
    amenities: ["Wi-Fi", "Air conditioning", "Parking", "Security", "Kitchen"],
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=85",
    images: ["https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"],
    description: "A polished two-room apartment in a central, well-connected area. Includes secure parking and convenient access to public transport and university facilities.",
  },
  {
    id: 4, title: "Cozy room in a student house", city: "Monastir", neighborhood: "Sidi Sabeur", address: "Rue Ibn Sina, Sidi Sabeur",
    price: 420, type: "Private room", rooms: 1, bathrooms: 1, institution: "University of Monastir", distance: 1.8,
    status: "Available", ownerId: "owner-demo", ownerName: "Sara Ben Ammar", ownerPhone: "+216 22 55 12 34",
    amenities: ["Wi-Fi", "Furnished", "Laundry", "Study desk", "Security"],
    image: "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?auto=format&fit=crop&w=1200&q=85",
    images: ["https://images.unsplash.com/photo-1560185007-5f0bb1866cab?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85"],
    description: "An inviting private room in a friendly student residence close to cafés and transport. Utilities and Wi-Fi are included in the monthly rent.",
  },
  {
    id: 5, title: "Quiet residence studio", city: "Ariana", neighborhood: "Ennasr", address: "Avenue Hédi Nouira, Ennasr",
    price: 580, type: "Studio", rooms: 1, bathrooms: 1, institution: "University of Tunis", distance: 3.1,
    status: "Rented", ownerId: "owner-demo", ownerName: "Sara Ben Ammar", ownerPhone: "+216 22 55 12 34",
    amenities: ["Wi-Fi", "Furnished", "Kitchen", "Balcony", "Parking"],
    image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=85",
    images: ["https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?auto=format&fit=crop&w=1200&q=85"],
    description: "A calm and practical residence studio with private balcony and excellent public transport connections for easy access to campus.",
  },
  {
    id: 6, title: "Bright family-style apartment", city: "Bizerte", neighborhood: "Corniche", address: "Rue Habib Bourguiba, Corniche",
    price: 720, type: "Apartment", rooms: 3, bathrooms: 2, institution: "University of Carthage", distance: 4.2,
    status: "Available", ownerId: "owner-demo", ownerName: "Sara Ben Ammar", ownerPhone: "+216 22 55 12 34",
    amenities: ["Wi-Fi", "Air conditioning", "Furnished", "Kitchen", "Private bathroom"],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
    images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=85"],
    description: "Spacious, recently renovated apartment for students who want room to share. Two bathrooms, modern kitchen and fast Wi-Fi make it move-in ready.",
  }
];
