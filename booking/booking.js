class VivasTripAutoBooking {
    constructor() {
        console.log('🚀 Initializing Vivas Trip Auto-Booking System...');
        
        // Core configuration
        this.config = {
            primaryColor: '#1a6dbe',
            secondaryColor: '#ffd51c',
            accentColor: '#2e8b57',
            maxPassengers: 5
        };

        // Data stores for enhanced booking flow
        this.selectedPackage = null;
        this.bookingData = {
            travelers: [],
            selectedFlight: null,
            selectedHotel: null,
            selectedActivities: [],
            paymentMethod: 'card',
            contactInfo: {}
        };
        
        this.currentBookingStep = 1;
        this.totalSteps = 5;
        
        // Real-time pricing data (simulated)
        this.realTimeData = {
            basePrices: {
                flights: 300,
                hotels: 120,
                activities: 50
            },
            seasonalMultipliers: {
                'summer': 1.3,
                'winter': 0.9,
                'spring': 1.1,
                'fall': 1.0
            },
            dayOfWeekMultiplier: {
                0: 0.9,  // Sunday
                1: 1.0,  // Monday
                2: 1.0,  // Tuesday
                3: 1.1,  // Wednesday
                4: 1.2,  // Thursday
                5: 1.3,  // Friday
                6: 1.2   // Saturday
            }
        };

        // ================== COMPREHENSIVE DESTINATION DATASET ==================
        this.DESTINATION_DATA = {
            // ========== PHILIPPINES ==========
            'manila': {
                flights: [
                    { id: 'F-MNL-001', from: 'HKG', to: 'MNL', airline: 'Philippine Airlines', time: '08:00 - 10:00', duration: '2h', basePrice: 180, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 },
                    { id: 'F-MNL-002', from: 'SIN', to: 'MNL', airline: 'Cebu Pacific', time: '14:00 - 16:30', duration: '3.5h', basePrice: 150, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.0 },
                    { id: 'F-MNL-003', from: 'LAX', to: 'MNL', airline: 'Philippine Airlines', time: '22:00 - 05:00 (+2)', duration: '14h', basePrice: 850, class: 'Economy', popularity: 0.6, seasonalAdjustment: 1.2 }
                ],
                hotels: [
                    { id: 'H-MNL-001', name: 'The Peninsula Manila', location: 'Makati City', rating: 4.8, basePrice: 180, features: ['City Center', 'Luxury Spa', 'Rooftop Pool', 'Fine Dining'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.8, demandMultiplier: 1.2 },
                    { id: 'H-MNL-002', name: 'Okada Manila', location: 'Entertainment City', rating: 4.7, basePrice: 150, features: ['Beachfront', 'Casino', 'Multiple Restaurants', 'Spa'], image: 'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.75, demandMultiplier: 1.1 }
                ],
                activities: [
                    { id: 'A-MNL-001', name: 'Intramuros & Fort Santiago Tour', description: 'Explore the historic walled city and Spanish-era fort', duration: '4 hours', basePrice: 45, image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.85, seasonalPrice: 1.1 },
                    { id: 'A-MNL-002', name: 'Taal Volcano Day Trip', description: 'Visit the world\'s smallest active volcano with lake views', duration: '8 hours', basePrice: 75, image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.8, seasonalPrice: 1.0 }
                ]
            },
            'palawan': {
                flights: [
                    { id: 'F-PPS-001', from: 'MNL', to: 'PPS', airline: 'Philippine Airlines', time: '06:00 - 07:30', duration: '1.5h', basePrice: 100, class: 'Economy', popularity: 0.85, seasonalAdjustment: 1.3 },
                    { id: 'F-PPS-002', from: 'SIN', to: 'PPS', airline: 'Cebu Pacific', time: '10:00 - 13:00', duration: '3h', basePrice: 180, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.2 }
                ],
                hotels: [
                    { id: 'H-PPS-001', name: 'El Nido Resorts Pangulasian Island', location: 'El Nido, Palawan', rating: 4.9, basePrice: 450, features: ['Private Island', 'Beachfront Villas', 'Infinity Pool', 'Spa', 'Diving Center'], image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.5 }
                ],
                activities: [
                    { id: 'A-PPS-001', name: 'Puerto Princesa Underground River Tour', description: 'UNESCO World Heritage site boat tour through spectacular cave system', duration: '8 hours', basePrice: 80, image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.3 },
                    { id: 'A-PPS-002', name: 'El Nido Island Hopping Tour A', description: 'Visit Big Lagoon, Small Lagoon, Secret Lagoon, and Shimizu Island', duration: '7 hours', basePrice: 65, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'boracay': {
                flights: [
                    { id: 'F-MPH-001', from: 'MNL', to: 'MPH', airline: 'Cebu Pacific', time: '08:00 - 09:10', duration: '1h 10m', basePrice: 80, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.4 },
                    { id: 'F-MPH-002', from: 'ICN', to: 'MPH', airline: 'Air Seoul', time: '22:00 - 02:00 (+1)', duration: '4h', basePrice: 250, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.3 }
                ],
                hotels: [
                    { id: 'H-BOR-001', name: 'Shangri-La Boracay', location: 'Boracay Island', rating: 4.9, basePrice: 380, features: ['Private Beach', 'Cliffside Villas', 'Infinity Pool', 'Kids Club', 'Water Sports'], image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.95, demandMultiplier: 1.6 }
                ],
                activities: [
                    { id: 'A-BOR-001', name: 'Sunset Paraw Sailing', description: 'Traditional Filipino sailboat cruise during magical sunset', duration: '2 hours', basePrice: 40, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.3 },
                    { id: 'A-BOR-002', name: 'Island Hopping & Snorkeling', description: 'Visit Crystal Cove Island, Puka Beach, and Crocodile Island', duration: '6 hours', basePrice: 55, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'cebu': {
                flights: [
                    { id: 'F-CEB-001', from: 'MNL', to: 'CEB', airline: 'Philippine Airlines', time: '06:00 - 07:30', duration: '1.5h', basePrice: 70, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-CEB-001', name: 'Shangri-La Mactan Resort & Spa', location: 'Mactan Island', rating: 4.8, basePrice: 220, features: ['Private Beach', 'Water Park', 'Marine Sanctuary', 'Golf', 'Spa'], image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-CEB-001', name: 'Oslob Whale Shark Watching', description: 'Swim with gentle whale sharks in their natural habitat', duration: '10 hours', basePrice: 95, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.4 }
                ]
            },
            'bohol': {
                flights: [
                    { id: 'F-TAG-001', from: 'MNL', to: 'TAG', airline: 'Philippine Airlines', time: '07:00 - 08:30', duration: '1.5h', basePrice: 90, class: 'Economy', popularity: 0.75, seasonalAdjustment: 1.2 }
                ],
                hotels: [
                    { id: 'H-BOH-001', name: 'Bohol Beach Club', location: 'Panglao Island', rating: 4.7, basePrice: 180, features: ['Beachfront', 'Private Beach', 'Pool', 'Spa', 'Water Sports'], image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.8, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-BOH-001', name: 'Chocolate Hills & Tarsier Sanctuary', description: 'Visit iconic geological formation and world\'s smallest primates', duration: '6 hours', basePrice: 65, image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },

            // ========== ASIA (EXCLUDING PH) ==========
            'bali': {
                flights: [
                    { id: 'F-BAL-001', from: 'SYD', to: 'DPS', airline: 'Qantas', time: '08:00 - 13:00', duration: '6h', basePrice: 450, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.2 },
                    { id: 'F-BAL-002', from: 'SIN', to: 'DPS', airline: 'Garuda', time: '14:00 - 15:30', duration: '2.5h', basePrice: 220, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-BAL-001', name: 'The Luxe Bali Resort', location: 'Seminyak Beach', rating: 4.8, basePrice: 220, features: ['Pool', 'Spa', 'Beachfront'], image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-BAL-001', name: 'Ubud Rice Terraces Tour', description: 'Explore beautiful rice terraces', duration: '6 hours', basePrice: 65, image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.1 }
                ]
            },
            'tokyo': {
                flights: [
                    { id: 'F-TYO-001', from: 'LAX', to: 'NRT', airline: 'ANA', time: '11:00 - 15:00 (+1)', duration: '11h', basePrice: 850, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 },
                    { id: 'F-TYO-002', from: 'SIN', to: 'HND', airline: 'Japan Airlines', time: '18:00 - 23:00', duration: '7h', basePrice: 480, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-TYO-001', name: 'Park Hyatt Tokyo', location: 'Shinjuku', rating: 4.9, basePrice: 350, features: ['City View', 'Spa', 'Fine Dining'], image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-TYO-001', name: 'Tokyo SkyTree & Asakusa Tour', description: 'Visit the tallest tower and historic temples', duration: '5 hours', basePrice: 70, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.15 }
                ]
            },
            'bangkok': {
                flights: [
                    { id: 'F-BKK-001', from: 'SIN', to: 'BKK', airline: 'Thai Airways', time: '09:00 - 10:30', duration: '2.5h', basePrice: 180, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.0 },
                    { id: 'F-BKK-002', from: 'HKG', to: 'BKK', airline: 'Cathay Pacific', time: '13:00 - 15:00', duration: '3h', basePrice: 220, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-BKK-001', name: 'Mandarin Oriental Bangkok', location: 'Chao Phraya River', rating: 4.9, basePrice: 280, features: ['River View', 'Spa', 'Fine Dining'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-BKK-001', name: 'Grand Palace & Wat Phra Kaew', description: 'Visit the royal palace and Emerald Buddha', duration: '4 hours', basePrice: 50, image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.1 }
                ]
            },
            'singapore': {
                flights: [
                    { id: 'F-SIN-001', from: 'KUL', to: 'SIN', airline: 'Singapore Airlines', time: '08:00 - 09:00', duration: '1h', basePrice: 120, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.0 },
                    { id: 'F-SIN-002', from: 'BKK', to: 'SIN', airline: 'AirAsia', time: '14:00 - 16:00', duration: '2h', basePrice: 100, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-SIN-001', name: 'Marina Bay Sands', location: 'Marina Bay', rating: 4.8, basePrice: 380, features: ['Infinity Pool', 'Casino', 'Shopping'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-SIN-001', name: 'Gardens by the Bay', description: 'Explore futuristic gardens and Supertree Grove', duration: '3 hours', basePrice: 40, image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.1 }
                ]
            },
            'seoul': {
                flights: [
                    { id: 'F-SEL-001', from: 'NRT', to: 'ICN', airline: 'Korean Air', time: '10:00 - 12:30', duration: '2.5h', basePrice: 250, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 },
                    { id: 'F-SEL-002', from: 'PEK', to: 'ICN', airline: 'Asiana Airlines', time: '13:00 - 15:30', duration: '2.5h', basePrice: 220, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-SEL-001', name: 'Lotte Hotel Seoul', location: 'Jung-gu', rating: 4.7, basePrice: 200, features: ['City Center', 'Spa', 'Multiple Restaurants'], image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.8, demandMultiplier: 1.1 }
                ],
                activities: [
                    { id: 'A-SEL-001', name: 'Gyeongbokgung Palace Tour', description: 'Visit the main royal palace of Joseon dynasty', duration: '4 hours', basePrice: 45, image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.8, seasonalPrice: 1.1 }
                ]
            },
            'hong kong': {
                flights: [
                    { id: 'F-HKG-001', from: 'TPE', to: 'HKG', airline: 'Cathay Pacific', time: '09:00 - 11:00', duration: '2h', basePrice: 180, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.0 },
                    { id: 'F-HKG-002', from: 'BKK', to: 'HKG', airline: 'Hong Kong Airlines', time: '14:00 - 16:30', duration: '2.5h', basePrice: 200, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-HKG-001', name: 'The Ritz-Carlton Hong Kong', location: 'Kowloon', rating: 4.9, basePrice: 320, features: ['Harbor View', 'Spa', 'Michelin Star Dining'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-HKG-001', name: 'Victoria Peak Tram & Sky Terrace', description: 'Get panoramic views of Hong Kong', duration: '3 hours', basePrice: 55, image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.1 }
                ]
            },
            'phuket': {
                flights: [
                    { id: 'F-HKT-001', from: 'SIN', to: 'HKT', airline: 'Singapore Airlines', time: '09:00 - 10:30', duration: '1.5h', basePrice: 150, class: 'Economy', popularity: 0.85, seasonalAdjustment: 1.2 },
                    { id: 'F-HKT-002', from: 'HKG', to: 'HKT', airline: 'Cathay Pacific', time: '13:00 - 15:30', duration: '2.5h', basePrice: 200, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-HKT-001', name: 'The Slate Phuket', location: 'Nai Yang Beach', rating: 4.8, basePrice: 250, features: ['Design Hotel', 'Multiple Pools', 'Spa', 'Private Beach'], image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.4 }
                ],
                activities: [
                    { id: 'A-HKT-001', name: 'Phi Phi Islands Speedboat Tour', description: 'Visit Maya Bay, Monkey Beach, and snorkeling spots', duration: '8 hours', basePrice: 75, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.3 }
                ]
            },
            'chiang mai': {
                flights: [
                    { id: 'F-CNX-001', from: 'BKK', to: 'CNX', airline: 'Thai Airways', time: '08:00 - 09:20', duration: '1h 20m', basePrice: 80, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-CNX-001', name: 'Four Seasons Resort Chiang Mai', location: 'Mae Rim Valley', rating: 4.9, basePrice: 350, features: ['Rice Terrace Views', 'Luxury Villas', 'Spa', 'Cooking Classes'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-CNX-001', name: 'Elephant Sanctuary & Doi Suthep Temple', description: 'Ethical elephant experience and golden temple visit', duration: '8 hours', basePrice: 85, image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'hanoi': {
                flights: [
                    { id: 'F-HAN-001', from: 'SIN', to: 'HAN', airline: 'Vietnam Airlines', time: '10:00 - 13:00', duration: '3h', basePrice: 180, class: 'Economy', popularity: 0.75, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-HAN-001', name: 'Sofitel Legend Metropole Hanoi', location: 'French Quarter', rating: 4.9, basePrice: 280, features: ['Historic Hotel', 'Colonial Architecture', 'Pool', 'Heritage Wing'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-HAN-001', name: 'Halong Bay Cruise Overnight', description: '2-day luxury cruise through UNESCO World Heritage site', duration: '2 days', basePrice: 200, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.3 }
                ]
            },

            // ========== EUROPE ==========
            'paris': {
                flights: [
                    { id: 'F-PAR-001', from: 'LHR', to: 'CDG', airline: 'Air France', time: '09:00 - 10:30', duration: '1.5h', basePrice: 150, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.2 },
                    { id: 'F-PAR-002', from: 'FRA', to: 'CDG', airline: 'Lufthansa', time: '11:00 - 12:30', duration: '1.5h', basePrice: 140, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-PAR-001', name: 'Hotel Ritz Paris', location: 'Place Vendôme', rating: 4.9, basePrice: 800, features: ['Luxury', 'Michelin Star', 'Spa'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.95, demandMultiplier: 1.4 }
                ],
                activities: [
                    { id: 'A-PAR-001', name: 'Eiffel Tower & Seine River Cruise', description: 'Skip-the-line access and romantic river cruise', duration: '4 hours', basePrice: 80, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.3 }
                ]
            },
            'london': {
                flights: [
                    { id: 'F-LON-001', from: 'JFK', to: 'LHR', airline: 'British Airways', time: '18:00 - 06:00 (+1)', duration: '7h', basePrice: 600, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.2 },
                    { id: 'F-LON-002', from: 'CDG', to: 'LHR', airline: 'EasyJet', time: '09:00 - 09:45', duration: '45m', basePrice: 80, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-LON-001', name: 'The Savoy', location: 'Strand', rating: 4.9, basePrice: 450, features: ['Thames View', 'Historic', 'Afternoon Tea'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-LON-001', name: 'London Eye & Thames Cruise', description: '360-degree views and river sightseeing', duration: '3 hours', basePrice: 65, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'rome': {
                flights: [
                    { id: 'F-ROM-001', from: 'CDG', to: 'FCO', airline: 'Alitalia', time: '10:00 - 12:00', duration: '2h', basePrice: 180, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.2 },
                    { id: 'F-ROM-002', from: 'MAD', to: 'FCO', airline: 'Iberia', time: '14:00 - 16:00', duration: '2h', basePrice: 160, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-ROM-001', name: 'Hotel de Russie', location: 'Via del Babuino', rating: 4.8, basePrice: 350, features: ['Historic', 'Garden', 'Spa'], image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-ROM-001', name: 'Colosseum & Roman Forum Tour', description: 'Skip-the-line access to ancient Rome', duration: '3 hours', basePrice: 70, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.3 }
                ]
            },
            'barcelona': {
                flights: [
                    { id: 'F-BCN-001', from: 'CDG', to: 'BCN', airline: 'Vueling', time: '09:00 - 11:00', duration: '2h', basePrice: 120, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.2 },
                    { id: 'F-BCN-002', from: 'LHR', to: 'BCN', airline: 'British Airways', time: '14:00 - 16:30', duration: '2.5h', basePrice: 140, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-BCN-001', name: 'Hotel Arts Barcelona', location: 'Olympic Village', rating: 4.8, basePrice: 280, features: ['Beachfront', 'Spa', 'Rooftop Pool'], image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-BCN-001', name: 'Sagrada Familia & Park Güell', description: 'Gaudi architecture masterpieces', duration: '4 hours', basePrice: 75, image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'amsterdam': {
                flights: [
                    { id: 'F-AMS-001', from: 'LHR', to: 'AMS', airline: 'KLM', time: '08:00 - 10:00', duration: '1h', basePrice: 110, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 },
                    { id: 'F-AMS-002', from: 'CDG', to: 'AMS', airline: 'Air France', time: '13:00 - 14:30', duration: '1.5h', basePrice: 120, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-AMS-001', name: 'Conservatorium Hotel', location: 'Museum Quarter', rating: 4.9, basePrice: 320, features: ['Design Hotel', 'Spa', 'Fine Dining'], image: 'https://images.unsplash.com/photo-1512474932043-8d3c8f57c223?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-AMS-001', name: 'Canal Cruise & Van Gogh Museum', description: 'Scenic canal tour and art experience', duration: '5 hours', basePrice: 65, image: 'https://images.unsplash.com/photo-1512474932043-8d3c8f57c223?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'prague': {
                flights: [
                    { id: 'F-PRG-001', from: 'LHR', to: 'PRG', airline: 'Czech Airlines', time: '09:00 - 11:30', duration: '2h', basePrice: 130, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.0 },
                    { id: 'F-PRG-002', from: 'CDG', to: 'PRG', airline: 'Air France', time: '14:00 - 16:00', duration: '2h', basePrice: 140, class: 'Economy', popularity: 0.6, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-PRG-001', name: 'Four Seasons Hotel Prague', location: 'Old Town', rating: 4.8, basePrice: 250, features: ['River View', 'Spa', 'Historic Building'], image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.8, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-PRG-001', name: 'Prague Castle & Charles Bridge', description: 'Historic castle and famous bridge', duration: '4 hours', basePrice: 50, image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.1 }
                ]
            },
            'istanbul': {
                flights: [
                    { id: 'F-IST-001', from: 'LHR', to: 'IST', airline: 'Turkish Airlines', time: '10:00 - 15:30', duration: '3.5h', basePrice: 250, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-IST-001', name: 'Çırağan Palace Kempinski', location: 'Bosphorus Strait', rating: 4.9, basePrice: 350, features: ['Ottoman Palace', 'Bosphorus View', 'Infinity Pool', 'Imperial Spa'], image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.4 }
                ],
                activities: [
                    { id: 'A-IST-001', name: 'Blue Mosque & Hagia Sophia Tour', description: 'Skip-the-line access to iconic historical sites', duration: '4 hours', basePrice: 70, image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.3 }
                ]
            },
            'santorini': {
                flights: [
                    { id: 'F-JTR-001', from: 'ATH', to: 'JTR', airline: 'Aegean Airlines', time: '08:00 - 09:00', duration: '45m', basePrice: 100, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.5 }
                ],
                hotels: [
                    { id: 'H-JTR-001', name: 'Katikies Hotel', location: 'Oia, Santorini', rating: 4.9, basePrice: 600, features: ['Caldera View', 'Infinity Pool', 'Cave Suites', 'Sunset Views'], image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.95, demandMultiplier: 1.6 }
                ],
                activities: [
                    { id: 'A-JTR-001', name: 'Caldera Sunset Cruise with Dinner', description: 'Catamaran cruise with swimming, dinner, and Oia sunset view', duration: '5 hours', basePrice: 120, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.98, seasonalPrice: 1.4 }
                ]
            },

            // ========== NORTH AMERICA ==========
            'new york': {
                flights: [
                    { id: 'F-NYC-001', from: 'LAX', to: 'JFK', airline: 'Delta', time: '08:00 - 16:30', duration: '5.5h', basePrice: 300, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.2 },
                    { id: 'F-NYC-002', from: 'LHR', to: 'JFK', airline: 'British Airways', time: '18:00 - 21:00', duration: '7h', basePrice: 550, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.3 }
                ],
                hotels: [
                    { id: 'H-NYC-001', name: 'The Plaza Hotel', location: 'Fifth Avenue', rating: 4.8, basePrice: 500, features: ['Central Park View', 'Luxury', 'Historic'], image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.4 }
                ],
                activities: [
                    { id: 'A-NYC-001', name: 'Statue of Liberty & Ellis Island', description: 'Ferry tour and monument visit', duration: '4 hours', basePrice: 60, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'los angeles': {
                flights: [
                    { id: 'F-LAX-001', from: 'JFK', to: 'LAX', airline: 'American Airlines', time: '09:00 - 12:00', duration: '6h', basePrice: 280, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.1 },
                    { id: 'F-LAX-002', from: 'SFO', to: 'LAX', airline: 'Southwest', time: '14:00 - 15:00', duration: '1h', basePrice: 120, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-LAX-001', name: 'The Beverly Hills Hotel', location: 'Beverly Hills', rating: 4.9, basePrice: 600, features: ['Pool', 'Spa', 'Celebrity Spotting'], image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-LAX-001', name: 'Hollywood Walk of Fame & Universal Studios', description: 'Celebrity stars and movie theme park', duration: '8 hours', basePrice: 150, image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'las vegas': {
                flights: [
                    { id: 'F-LAS-001', from: 'LAX', to: 'LAS', airline: 'Spirit', time: '10:00 - 11:00', duration: '1h', basePrice: 80, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.0 },
                    { id: 'F-LAS-002', from: 'JFK', to: 'LAS', airline: 'JetBlue', time: '18:00 - 21:00', duration: '5h', basePrice: 250, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-LAS-001', name: 'Bellagio Hotel & Casino', location: 'Las Vegas Strip', rating: 4.8, basePrice: 200, features: ['Fountain Show', 'Casino', 'Fine Dining'], image: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-LAS-001', name: 'Grand Canyon Helicopter Tour', description: 'Scenic helicopter flight to Grand Canyon', duration: '6 hours', basePrice: 350, image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.8, seasonalPrice: 1.1 }
                ]
            },
            'miami': {
                flights: [
                    { id: 'F-MIA-001', from: 'JFK', to: 'MIA', airline: 'American Airlines', time: '09:00 - 12:00', duration: '3h', basePrice: 180, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.3 },
                    { id: 'F-MIA-002', from: 'ATL', to: 'MIA', airline: 'Delta', time: '14:00 - 16:00', duration: '2h', basePrice: 150, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.2 }
                ],
                hotels: [
                    { id: 'H-MIA-001', name: 'Fontainebleau Miami Beach', location: 'Miami Beach', rating: 4.7, basePrice: 250, features: ['Oceanfront', 'Multiple Pools', 'Nightclub'], image: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-MIA-001', name: 'Everglades Airboat Adventure', description: 'Wildlife spotting in the Everglades', duration: '5 hours', basePrice: 85, image: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.8, seasonalPrice: 1.1 }
                ]
            },
            'toronto': {
                flights: [
                    { id: 'F-YYZ-001', from: 'JFK', to: 'YYZ', airline: 'Air Canada', time: '09:00 - 10:30', duration: '1.5h', basePrice: 160, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 },
                    { id: 'F-YYZ-002', from: 'ORD', to: 'YYZ', airline: 'United', time: '14:00 - 16:00', duration: '1.5h', basePrice: 150, class: 'Economy', popularity: 0.6, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-YYZ-001', name: 'The Ritz-Carlton Toronto', location: 'Financial District', rating: 4.8, basePrice: 280, features: ['Lake View', 'Spa', 'Fine Dining'], image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.8, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-YYZ-001', name: 'CN Tower & Harbourfront Cruise', description: 'Observation deck and lake cruise', duration: '4 hours', basePrice: 70, image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.8, seasonalPrice: 1.1 }
                ]
            },

            // ========== OCEANIA ==========
            'sydney': {
                flights: [
                    { id: 'F-SYD-001', from: 'LAX', to: 'SYD', airline: 'Qantas', time: '21:00 - 06:00 (+2)', duration: '15h', basePrice: 900, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.2 },
                    { id: 'F-SYD-002', from: 'SIN', to: 'SYD', airline: 'Singapore Airlines', time: '08:00 - 18:00', duration: '8h', basePrice: 600, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 }
                ],
                hotels: [
                    { id: 'H-SYD-001', name: 'Park Hyatt Sydney', location: 'Circular Quay', rating: 4.9, basePrice: 450, features: ['Opera House View', 'Spa', 'Harbor View'], image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.9, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-SYD-001', name: 'Sydney Opera House Tour & Bridge Climb', description: 'Guided tour and harbor bridge experience', duration: '5 hours', basePrice: 180, image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.2 }
                ]
            },
            'melbourne': {
                flights: [
                    { id: 'F-MEL-001', from: 'SYD', to: 'MEL', airline: 'Virgin Australia', time: '08:00 - 09:30', duration: '1.5h', basePrice: 120, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.0 },
                    { id: 'F-MEL-002', from: 'AKL', to: 'MEL', airline: 'Air New Zealand', time: '10:00 - 12:00', duration: '3.5h', basePrice: 200, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-MEL-001', name: 'Crown Towers Melbourne', location: 'Southbank', rating: 4.8, basePrice: 250, features: ['River View', 'Casino', 'Multiple Restaurants'], image: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-MEL-001', name: 'Great Ocean Road Day Trip', description: 'Scenic coastal drive and Twelve Apostles', duration: '12 hours', basePrice: 120, image: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.1 }
                ]
            },
            'auckland': {
                flights: [
                    { id: 'F-AKL-001', from: 'SYD', to: 'AKL', airline: 'Air New Zealand', time: '08:00 - 13:00', duration: '3h', basePrice: 250, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 },
                    { id: 'F-AKL-002', from: 'LAX', to: 'AKL', airline: 'Qantas', time: '22:00 - 06:00 (+2)', duration: '13h', basePrice: 800, class: 'Economy', popularity: 0.6, seasonalAdjustment: 1.2 }
                ],
                hotels: [
                    { id: 'H-AKL-001', name: 'Sofitel Auckland Viaduct Harbour', location: 'Viaduct Harbour', rating: 4.7, basePrice: 220, features: ['Harbor View', 'Modern', 'Central Location'], image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.8, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-AKL-001', name: 'Waiheke Island Wine Tour', description: 'Vineyard visits and wine tasting', duration: '7 hours', basePrice: 110, image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.8, seasonalPrice: 1.1 }
                ]
            },

            // ========== MIDDLE EAST & AFRICA ==========
            'dubai': {
                flights: [
                    { id: 'F-DXB-001', from: 'LHR', to: 'DXB', airline: 'Emirates', time: '14:00 - 00:30 (+1)', duration: '7h', basePrice: 500, class: 'Economy', popularity: 0.9, seasonalAdjustment: 1.1 },
                    { id: 'F-DXB-002', from: 'SIN', to: 'DXB', airline: 'Singapore Airlines', time: '08:00 - 12:00', duration: '7h', basePrice: 450, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-DXB-001', name: 'Burj Al Arab Jumeirah', location: 'Jumeirah Beach', rating: 4.9, basePrice: 1200, features: ['7-Star', 'Private Beach', 'Luxury Suites'], image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.95, demandMultiplier: 1.5 }
                ],
                activities: [
                    { id: 'A-DXB-001', name: 'Burj Khalifa & Dubai Fountain Show', description: 'World\'s tallest building and water show', duration: '3 hours', basePrice: 100, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.2 }
                ]
            },
            'cairo': {
                flights: [
                    { id: 'F-CAI-001', from: 'LHR', to: 'CAI', airline: 'EgyptAir', time: '10:00 - 16:00', duration: '5h', basePrice: 350, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.1 },
                    { id: 'F-CAI-002', from: 'CDG', to: 'CAI', airline: 'Air France', time: '13:00 - 18:00', duration: '4.5h', basePrice: 320, class: 'Economy', popularity: 0.6, seasonalAdjustment: 1.0 }
                ],
                hotels: [
                    { id: 'H-CAI-001', name: 'Four Seasons Hotel Cairo at Nile Plaza', location: 'Garden City', rating: 4.8, basePrice: 200, features: ['Nile View', 'Spa', 'Multiple Pools'], image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.8, demandMultiplier: 1.2 }
                ],
                activities: [
                    { id: 'A-CAI-001', name: 'Pyramids of Giza & Sphinx Tour', description: 'Ancient wonders and camel ride', duration: '6 hours', basePrice: 80, image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.95, seasonalPrice: 1.2 }
                ]
            },
            'cape town': {
                flights: [
                    { id: 'F-CPT-001', from: 'LHR', to: 'CPT', airline: 'British Airways', time: '20:00 - 08:00 (+1)', duration: '11h', basePrice: 700, class: 'Economy', popularity: 0.8, seasonalAdjustment: 1.3 },
                    { id: 'F-CPT-002', from: 'DXB', to: 'CPT', airline: 'Emirates', time: '08:00 - 16:00', duration: '9h', basePrice: 600, class: 'Economy', popularity: 0.7, seasonalAdjustment: 1.2 }
                ],
                hotels: [
                    { id: 'H-CPT-001', name: 'The Table Bay Hotel', location: 'V&A Waterfront', rating: 4.8, basePrice: 250, features: ['Harbor View', 'Luxury', 'Ocean Views'], image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', occupancy: 0.85, demandMultiplier: 1.3 }
                ],
                activities: [
                    { id: 'A-CPT-001', name: 'Table Mountain & Cape Peninsula Tour', description: 'Cable car and scenic coastal drive', duration: '8 hours', basePrice: 120, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', popularity: 0.9, seasonalPrice: 1.3 }
                ]
            }
        };

        // ================== ENHANCED CITIES DATASET ==================
        this.CITIES = [
            // PHILIPPINES
            { name: 'Manila (MNL)', type: 'city', country: 'Philippines', popularity: 0.75, basePrice: 600 },
            { name: 'Cebu (CEB)', type: 'city', country: 'Philippines', popularity: 0.65, basePrice: 550 },
            { name: 'Clark (CRK)', type: 'city', country: 'Philippines', popularity: 0.5, basePrice: 500 },
            { name: 'Davao (DVO)', type: 'city', country: 'Philippines', popularity: 0.45, basePrice: 480 },
            
            // NORTH AMERICA
            { name: 'New York (JFK)', type: 'city', country: 'USA', popularity: 0.9, basePrice: 800 },
            { name: 'Los Angeles (LAX)', type: 'city', country: 'USA', popularity: 0.8, basePrice: 700 },
            { name: 'Chicago (ORD)', type: 'city', country: 'USA', popularity: 0.7, basePrice: 650 },
            { name: 'Miami (MIA)', type: 'city', country: 'USA', popularity: 0.75, basePrice: 680 },
            { name: 'San Francisco (SFO)', type: 'city', country: 'USA', popularity: 0.8, basePrice: 720 },
            { name: 'Seattle (SEA)', type: 'city', country: 'USA', popularity: 0.7, basePrice: 650 },
            { name: 'Boston (BOS)', type: 'city', country: 'USA', popularity: 0.65, basePrice: 620 },
            { name: 'Toronto (YYZ)', type: 'city', country: 'Canada', popularity: 0.7, basePrice: 600 },
            { name: 'Vancouver (YVR)', type: 'city', country: 'Canada', popularity: 0.65, basePrice: 580 },
            { name: 'Mexico City (MEX)', type: 'city', country: 'Mexico', popularity: 0.6, basePrice: 550 },
            
            // EUROPE
            { name: 'London (LHR)', type: 'city', country: 'UK', popularity: 0.85, basePrice: 750 },
            { name: 'Paris (CDG)', type: 'city', country: 'France', popularity: 0.9, basePrice: 780 },
            { name: 'Frankfurt (FRA)', type: 'city', country: 'Germany', popularity: 0.75, basePrice: 720 },
            { name: 'Amsterdam (AMS)', type: 'city', country: 'Netherlands', popularity: 0.8, basePrice: 740 },
            { name: 'Madrid (MAD)', type: 'city', country: 'Spain', popularity: 0.7, basePrice: 700 },
            { name: 'Rome (FCO)', type: 'city', country: 'Italy', popularity: 0.8, basePrice: 720 },
            { name: 'Zurich (ZRH)', type: 'city', country: 'Switzerland', popularity: 0.65, basePrice: 800 },
            { name: 'Istanbul (IST)', type: 'city', country: 'Turkey', popularity: 0.75, basePrice: 600 },
            { name: 'Athens (ATH)', type: 'city', country: 'Greece', popularity: 0.7, basePrice: 580 },
            { name: 'Lisbon (LIS)', type: 'city', country: 'Portugal', popularity: 0.65, basePrice: 560 },
            { name: 'Dublin (DUB)', type: 'city', country: 'Ireland', popularity: 0.7, basePrice: 590 },
            
            // ASIA
            { name: 'Tokyo (NRT)', type: 'city', country: 'Japan', popularity: 0.8, basePrice: 850 },
            { name: 'Singapore (SIN)', type: 'city', country: 'Singapore', popularity: 0.8, basePrice: 650 },
            { name: 'Hong Kong (HKG)', type: 'city', country: 'China', popularity: 0.85, basePrice: 700 },
            { name: 'Bangkok (BKK)', type: 'city', country: 'Thailand', popularity: 0.85, basePrice: 550 },
            { name: 'Seoul (ICN)', type: 'city', country: 'South Korea', popularity: 0.75, basePrice: 750 },
            { name: 'Taipei (TPE)', type: 'city', country: 'Taiwan', popularity: 0.7, basePrice: 680 },
            { name: 'Shanghai (PVG)', type: 'city', country: 'China', popularity: 0.8, basePrice: 720 },
            { name: 'Mumbai (BOM)', type: 'city', country: 'India', popularity: 0.7, basePrice: 580 },
            { name: 'Delhi (DEL)', type: 'city', country: 'India', popularity: 0.65, basePrice: 560 },
            { name: 'Dubai (DXB)', type: 'city', country: 'UAE', popularity: 0.7, basePrice: 900 },
            { name: 'Kuala Lumpur (KUL)', type: 'city', country: 'Malaysia', popularity: 0.75, basePrice: 620 },
            { name: 'Phuket (HKT)', type: 'city', country: 'Thailand', popularity: 0.7, basePrice: 650 },
            { name: 'Hanoi (HAN)', type: 'city', country: 'Vietnam', popularity: 0.65, basePrice: 570 },
            { name: 'Ho Chi Minh City (SGN)', type: 'city', country: 'Vietnam', popularity: 0.7, basePrice: 590 },
            
            // OCEANIA
            { name: 'Sydney (SYD)', type: 'city', country: 'Australia', popularity: 0.75, basePrice: 950 },
            { name: 'Melbourne (MEL)', type: 'city', country: 'Australia', popularity: 0.7, basePrice: 900 },
            { name: 'Auckland (AKL)', type: 'city', country: 'New Zealand', popularity: 0.65, basePrice: 850 },
            { name: 'Brisbane (BNE)', type: 'city', country: 'Australia', popularity: 0.6, basePrice: 880 },
            
            // SOUTH AMERICA
            { name: 'São Paulo (GRU)', type: 'city', country: 'Brazil', popularity: 0.6, basePrice: 900 },
            { name: 'Buenos Aires (EZE)', type: 'city', country: 'Argentina', popularity: 0.55, basePrice: 850 },
            { name: 'Lima (LIM)', type: 'city', country: 'Peru', popularity: 0.5, basePrice: 800 },
            
            // AFRICA
            { name: 'Johannesburg (JNB)', type: 'city', country: 'South Africa', popularity: 0.6, basePrice: 800 },
            { name: 'Cairo (CAI)', type: 'city', country: 'Egypt', popularity: 0.55, basePrice: 750 },
            { name: 'Nairobi (NBO)', type: 'city', country: 'Kenya', popularity: 0.5, basePrice: 850 },
            { name: 'Casablanca (CMN)', type: 'city', country: 'Morocco', popularity: 0.45, basePrice: 700 }
        ];

        // ================== ENHANCED DESTINATIONS DATASET ==================
        this.DESTINATIONS = [
            // PHILIPPINES
            { name: 'Manila, Philippines', type: 'city', category: 'Cultural', popularity: 0.8, basePrice: 1100 },
            { name: 'Palawan, Philippines', type: 'beach', category: 'Adventure', popularity: 0.9, basePrice: 1800 },
            { name: 'Boracay, Philippines', type: 'beach', category: 'Relaxation', popularity: 0.85, basePrice: 1600 },
            { name: 'Cebu, Philippines', type: 'beach', category: 'Cultural', popularity: 0.75, basePrice: 1400 },
            { name: 'Bohol, Philippines', type: 'mountain', category: 'Adventure', popularity: 0.7, basePrice: 1300 },
            { name: 'Siargao, Philippines', type: 'beach', category: 'Adventure', popularity: 0.65, basePrice: 1500 },
            { name: 'Batanes, Philippines', type: 'mountain', category: 'Cultural', popularity: 0.6, basePrice: 1700 },
            
            // ASIA (EXCLUDING PH)
            { name: 'Bali, Indonesia', type: 'beach', category: 'Relaxation', popularity: 0.9, basePrice: 1200 },
            { name: 'Tokyo, Japan', type: 'city', category: 'Cultural', popularity: 0.85, basePrice: 1500 },
            { name: 'Bangkok, Thailand', type: 'city', category: 'Cultural', popularity: 0.9, basePrice: 1000 },
            { name: 'Singapore', type: 'city', category: 'Urban', popularity: 0.8, basePrice: 1300 },
            { name: 'Seoul, South Korea', type: 'city', category: 'Cultural', popularity: 0.75, basePrice: 1400 },
            { name: 'Hong Kong', type: 'city', category: 'Urban', popularity: 0.8, basePrice: 1350 },
            { name: 'Phuket, Thailand', type: 'beach', category: 'Relaxation', popularity: 0.85, basePrice: 1500 },
            { name: 'Kyoto, Japan', type: 'city', category: 'Cultural', popularity: 0.8, basePrice: 1450 },
            { name: 'Hanoi, Vietnam', type: 'city', category: 'Cultural', popularity: 0.75, basePrice: 1100 },
            { name: 'Shanghai, China', type: 'city', category: 'Urban', popularity: 0.75, basePrice: 1400 },
            { name: 'Chiang Mai, Thailand', type: 'city', category: 'Cultural', popularity: 0.8, basePrice: 1200 },
            { name: 'Ho Chi Minh City, Vietnam', type: 'city', category: 'Urban', popularity: 0.7, basePrice: 1000 },
            { name: 'Kuala Lumpur, Malaysia', type: 'city', category: 'Urban', popularity: 0.75, basePrice: 1200 },
            { name: 'Jaipur, India', type: 'city', category: 'Cultural', popularity: 0.7, basePrice: 900 },
            
            // EUROPE
            { name: 'Paris, France', type: 'city', category: 'Romantic', popularity: 0.9, basePrice: 1400 },
            { name: 'London, UK', type: 'city', category: 'Urban', popularity: 0.85, basePrice: 1600 },
            { name: 'Rome, Italy', type: 'city', category: 'Cultural', popularity: 0.9, basePrice: 1300 },
            { name: 'Barcelona, Spain', type: 'city', category: 'Cultural', popularity: 0.85, basePrice: 1300 },
            { name: 'Amsterdam, Netherlands', type: 'city', category: 'Cultural', popularity: 0.8, basePrice: 1250 },
            { name: 'Swiss Alps, Switzerland', type: 'mountain', category: 'Adventure', popularity: 0.7, basePrice: 1800 },
            { name: 'Santorini, Greece', type: 'beach', category: 'Romantic', popularity: 0.9, basePrice: 2200 },
            { name: 'Prague, Czech Republic', type: 'city', category: 'Cultural', popularity: 0.8, basePrice: 1100 },
            { name: 'Istanbul, Turkey', type: 'city', category: 'Cultural', popularity: 0.8, basePrice: 1200 },
            { name: 'Edinburgh, Scotland', type: 'city', category: 'Cultural', popularity: 0.8, basePrice: 1500 },
            { name: 'Mykonos, Greece', type: 'beach', category: 'Luxury', popularity: 0.85, basePrice: 2000 },
            { name: 'Lisbon, Portugal', type: 'city', category: 'Cultural', popularity: 0.75, basePrice: 1300 },
            { name: 'Dublin, Ireland', type: 'city', category: 'Cultural', popularity: 0.75, basePrice: 1400 },
            
            // NORTH AMERICA
            { name: 'New York City, USA', type: 'city', category: 'Urban', popularity: 0.85, basePrice: 1600 },
            { name: 'Los Angeles, USA', type: 'city', category: 'Urban', popularity: 0.8, basePrice: 1500 },
            { name: 'Las Vegas, USA', type: 'city', category: 'Entertainment', popularity: 0.8, basePrice: 1200 },
            { name: 'Miami, USA', type: 'beach', category: 'Relaxation', popularity: 0.75, basePrice: 1300 },
            { name: 'Cancun, Mexico', type: 'beach', category: 'Relaxation', popularity: 0.8, basePrice: 1100 },
            { name: 'Toronto, Canada', type: 'city', category: 'Urban', popularity: 0.7, basePrice: 1400 },
            { name: 'Vancouver, Canada', type: 'city', category: 'Urban', popularity: 0.75, basePrice: 1450 },
            { name: 'Hawaii, USA', type: 'beach', category: 'Relaxation', popularity: 0.85, basePrice: 2000 },
            { name: 'San Francisco, USA', type: 'city', category: 'Urban', popularity: 0.8, basePrice: 1550 },
            { name: 'Seattle, USA', type: 'city', category: 'Urban', popularity: 0.7, basePrice: 1400 },
            { name: 'Banff, Canada', type: 'mountain', category: 'Adventure', popularity: 0.8, basePrice: 2000 },
            
            // OCEANIA
            { name: 'Sydney, Australia', type: 'city', category: 'Urban', popularity: 0.8, basePrice: 1800 },
            { name: 'Melbourne, Australia', type: 'city', category: 'Urban', popularity: 0.75, basePrice: 1700 },
            { name: 'Queenstown, New Zealand', type: 'mountain', category: 'Adventure', popularity: 0.65, basePrice: 2000 },
            { name: 'Auckland, New Zealand', type: 'city', category: 'Urban', popularity: 0.7, basePrice: 1750 },
            { name: 'Fiji Islands', type: 'beach', category: 'Luxury', popularity: 0.7, basePrice: 2200 },
            { name: 'Gold Coast, Australia', type: 'beach', category: 'Relaxation', popularity: 0.65, basePrice: 1600 },
            
            // MIDDLE EAST & AFRICA
            { name: 'Dubai, UAE', type: 'city', category: 'Luxury', popularity: 0.8, basePrice: 1500 },
            { name: 'Maldives', type: 'beach', category: 'Luxury', popularity: 0.8, basePrice: 2500 },
            { name: 'Cape Town, South Africa', type: 'city', category: 'Adventure', popularity: 0.75, basePrice: 1600 },
            { name: 'Marrakech, Morocco', type: 'city', category: 'Cultural', popularity: 0.7, basePrice: 1200 },
            { name: 'Cairo, Egypt', type: 'city', category: 'Cultural', popularity: 0.75, basePrice: 1300 },
            { name: 'Seychelles', type: 'beach', category: 'Luxury', popularity: 0.75, basePrice: 2300 },
            { name: 'Zanzibar, Tanzania', type: 'beach', category: 'Adventure', popularity: 0.65, basePrice: 1800 },
            
            // SOUTH AMERICA
            { name: 'Rio de Janeiro, Brazil', type: 'beach', category: 'Adventure', popularity: 0.8, basePrice: 1500 },
            { name: 'Machu Picchu, Peru', type: 'mountain', category: 'Adventure', popularity: 0.7, basePrice: 1700 },
            { name: 'Buenos Aires, Argentina', type: 'city', category: 'Cultural', popularity: 0.65, basePrice: 1400 },
            { name: 'Galapagos Islands, Ecuador', type: 'beach', category: 'Adventure', popularity: 0.6, basePrice: 3000 },
            { name: 'Patagonia, Chile', type: 'mountain', category: 'Adventure', popularity: 0.55, basePrice: 2800 }
        ];

        // ================== ENHANCED PACKAGE TEMPLATES ==================
        this.PACKAGE_TEMPLATES = {
            beach: {
                name: "Tropical Paradise Escape",
                description: "Relax in luxury beach resorts with crystal clear waters and white sandy beaches",
                includes: ["Flights", "Beach Resort", "Airport Transfers", "Beach Equipment", "Welcome Drink", "Daily Breakfast", "Sunset View"],
                activities: ["Snorkeling", "Sunset Cruise", "Spa Treatment", "Beach Yoga", "Island Hopping"],
                baseMultiplier: 1.2
            },
            city: {
                name: "Cultural Explorer Experience",
                description: "Immerse yourself in vibrant city life, historic sites, and authentic local cuisine",
                includes: ["Flights", "4-Star Hotel", "Metro Pass", "Guided City Tour", "Museum Entries", "Local SIM Card", "City Map"],
                activities: ["Historical Tour", "Food Tasting", "Local Market Visit", "Cultural Show", "Architecture Tour"],
                baseMultiplier: 1.3
            },
            mountain: {
                name: "Alpine Adventure Retreat",
                description: "Experience breathtaking mountain views, hiking trails, and cozy mountain lodges",
                includes: ["Flights", "Mountain Lodge", "Transfer", "Hiking Gear", "Guide", "Meals", "Scenic Views"],
                activities: ["Mountain Hiking", "Cable Car Ride", "Spa Relaxation", "Local Cuisine", "Wildlife Watching"],
                baseMultiplier: 1.4
            },
            luxury: {
                name: "VIP Luxury Experience",
                description: "Ultimate luxury travel with exclusive access, premium services, and VIP treatment",
                includes: ["First/Business Class Flights", "5-Star Hotel", "Private Transfers", "Butler Service", "Gourmet Dining", "Spa Access", "Concierge Service"],
                activities: ["Private Tours", "Fine Dining", "Luxury Shopping", "VIP Events", "Helicopter Tours"],
                baseMultiplier: 2.0
            },
            adventure: {
                name: "Extreme Adventure Expedition",
                description: "Thrill-seeking adventures and extreme sports in exotic locations",
                includes: ["Flights", "Adventure Lodge", "Equipment Rental", "Expert Guides", "Safety Gear", "Transport"],
                activities: ["Extreme Sports", "Wilderness Trekking", "Water Sports", "Mountain Climbing", "Wildlife Safaris"],
                baseMultiplier: 1.5
            },
            family: {
                name: "Family Fun Getaway",
                description: "Perfect family vacation with activities for all ages and kid-friendly amenities",
                includes: ["Flights", "Family Resort", "Airport Transfers", "Kids Club", "Family Rooms", "Meal Plans", "Entertainment"],
                activities: ["Theme Parks", "Zoo Visits", "Beach Games", "Educational Tours", "Family Shows"],
                baseMultiplier: 1.3
            },
            honeymoon: {
                name: "Romantic Honeymoon Escape",
                description: "Intimate and romantic experiences for newlyweds and couples",
                includes: ["Flights", "Romantic Resort", "Private Transfers", "Honeymoon Suite", "Couples Spa", "Romantic Dining", "Special Surprises"],
                activities: ["Sunset Dinners", "Couples Massage", "Private Tours", "Romantic Cruises", "Photoshoot"],
                baseMultiplier: 1.6
            },
            business: {
                name: "Business Travel Package",
                description: "Efficient travel solutions for business professionals and corporate travelers",
                includes: ["Business Class Flights", "Business Hotel", "Airport Transfers", "Meeting Facilities", "WiFi", "Lounge Access", "Flexible Booking"],
                activities: ["City Networking", "Cultural Briefings", "Leisure Activities", "Spa Relaxation"],
                baseMultiplier: 1.8
            }
        };

        // Initialize
        this.init();
    }
    // ===== INITIALIZATION =====
    init() {
        console.log('🔧 Setting up Vivas Trip...');
        
        this.setupEventListeners();
        this.setupDateInputs();
        this.setupRealTimeSuggestions();
        this.showSmartAssistant();
        
        // Setup booking modal event listeners for enhanced flow
        this.setupBookingModal();
        
        console.log('✅ Vivas Trip Auto-Booking System Ready!');
    }

    // ===== SMART PRICING ALGORITHM =====
    getCurrentSeason() {
        const month = new Date().getMonth();
        if (month >= 5 && month <= 7) return 'summer';
        if (month >= 11 || month <= 1) return 'winter';
        if (month >= 2 && month <= 4) return 'spring';
        return 'fall';
    }

    getDynamicPrice(basePrice, options = {}) {
        let finalPrice = basePrice;
        
        // Apply seasonal adjustment
        const season = this.getCurrentSeason();
        const seasonalMultiplier = this.realTimeData.seasonalMultipliers[season] || 1.0;
        finalPrice *= seasonalMultiplier;
        
        // Apply day of week multiplier
        const dayOfWeek = new Date().getDay();
        const dayMultiplier = this.realTimeData.dayOfWeekMultiplier[dayOfWeek] || 1.0;
        finalPrice *= dayMultiplier;
        
        // Apply demand multiplier if provided
        if (options.demandMultiplier) {
            finalPrice *= options.demandMultiplier;
        }
        
        // Apply popularity multiplier
        if (options.popularity) {
            finalPrice *= (1 + (options.popularity * 0.2)); // 0-20% increase based on popularity
        }
        
        // Apply time-based adjustment (more expensive in morning and evening)
        const hour = new Date().getHours();
        if ((hour >= 9 && hour <= 11) || (hour >= 17 && hour <= 19)) {
            finalPrice *= 1.05; // 5% premium during peak hours
        }
        
        // Apply random fluctuation (±5%)
        const fluctuation = 0.95 + (Math.random() * 0.1);
        finalPrice *= fluctuation;
        
        // Round to nearest 10
        return Math.round(finalPrice / 10) * 10;
    }

    calculateRealTimeFlightPrice(flight, departureDate) {
        const basePrice = flight.basePrice;
        const daysUntilDeparture = Math.max(1, Math.floor((new Date(departureDate) - new Date()) / (1000 * 60 * 60 * 24)));
        
        let dynamicPrice = this.getDynamicPrice(basePrice, {
            popularity: flight.popularity,
            demandMultiplier: flight.seasonalAdjustment
        });
        
        // Apply booking window discount/penalty
        if (daysUntilDeparture > 60) {
            dynamicPrice *= 0.85; // 15% discount for booking far in advance
        } else if (daysUntilDeparture < 14) {
            dynamicPrice *= 1.25; // 25% premium for last-minute bookings
        } else if (daysUntilDeparture < 30) {
            dynamicPrice *= 1.15; // 15% premium
        }
        
        // Class multiplier
        if (flight.class === 'Business') {
            dynamicPrice *= 1.8;
        } else if (flight.class === 'Premium Economy') {
            dynamicPrice *= 1.4;
        }
        
        return Math.round(dynamicPrice);
    }

    calculateRealTimeHotelPrice(hotel, checkInDate, checkOutDate) {
        const nights = Math.max(1, Math.floor((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24)));
        let basePrice = hotel.basePrice;
        
        let dynamicPrice = this.getDynamicPrice(basePrice, {
            popularity: hotel.rating / 5,
            demandMultiplier: hotel.demandMultiplier
        });
        
        // Apply occupancy-based pricing
        if (hotel.occupancy > 0.9) {
            dynamicPrice *= 1.3; // 30% premium for high occupancy
        } else if (hotel.occupancy > 0.7) {
            dynamicPrice *= 1.15; // 15% premium
        }
        
        // Rating multiplier
        if (hotel.rating >= 4.8) {
            dynamicPrice *= 1.2;
        } else if (hotel.rating >= 4.5) {
            dynamicPrice *= 1.1;
        }
        
        // Calculate total for stay
        return Math.round(dynamicPrice * nights);
    }

    calculateRealTimeActivityPrice(activity) {
        const basePrice = activity.basePrice;
        
        let dynamicPrice = this.getDynamicPrice(basePrice, {
            popularity: activity.popularity,
            demandMultiplier: activity.seasonalPrice
        });
        
        // Duration multiplier
        const durationHours = parseInt(activity.duration) || 4;
        dynamicPrice *= (durationHours / 4); // Scale by duration
        
        return Math.round(dynamicPrice);
    }

    // ===== SETUP METHODS =====
    setupEventListeners() {
        console.log('🔗 Setting up event listeners...');
        
        // Main booking button
        const bookButton = document.getElementById('book-perfect-trip');
        if (bookButton) {
            bookButton.addEventListener('click', (e) => {
                e.preventDefault();
                this.initiateAutoBooking();
            });
        }

        // Inspiration deal buttons
        document.querySelectorAll('[onclick^="selectInspiration"]').forEach(button => {
            const originalOnclick = button.getAttribute('onclick');
            button.removeAttribute('onclick');
            button.addEventListener('click', () => {
                const destination = originalOnclick.match(/'([^']+)'/)[1];
                this.selectInspiration(destination);
            });
        });

        // Setup date validation
        const departureDate = document.getElementById('departure-date');
        const returnDate = document.getElementById('return-date');
        
        if (departureDate && returnDate) {
            departureDate.addEventListener('change', () => this.updateReturnDateMin());
            returnDate.addEventListener('change', () => this.validateDates());
        }

        // Setup travelers dropdown with max limit
        const travelersSelect = document.getElementById('travelers');
        if (travelersSelect) {
            travelersSelect.innerHTML = '';
            for (let i = 1; i <= this.config.maxPassengers; i++) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = i === 1 ? '1 Traveler' : `${i} Travelers`;
                if (i === 2) option.selected = true;
                travelersSelect.appendChild(option);
            }
        }
    }

    setupDateInputs() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const nextWeek = new Date(today);
        nextWeek.setDate(nextWeek.getDate() + 7);
        
        const departureInput = document.getElementById('departure-date');
        const returnInput = document.getElementById('return-date');
        
        if (departureInput) {
            departureInput.min = tomorrow.toISOString().split('T')[0];
            departureInput.value = nextWeek.toISOString().split('T')[0];
        }
        
        if (returnInput && departureInput) {
            const nextWeekPlus = new Date(nextWeek);
            nextWeekPlus.setDate(nextWeekPlus.getDate() + 7);
            returnInput.min = nextWeek.toISOString().split('T')[0];
            returnInput.value = nextWeekPlus.toISOString().split('T')[0];
        }
    }

    updateReturnDateMin() {
        const departureInput = document.getElementById('departure-date');
        const returnInput = document.getElementById('return-date');
        
        if (departureInput.value && returnInput) {
            const departureDate = new Date(departureInput.value);
            const minReturnDate = new Date(departureDate);
            minReturnDate.setDate(minReturnDate.getDate() + 1);
            
            returnInput.min = minReturnDate.toISOString().split('T')[0];
            
            // Update return date if it's now before the minimum
            const currentReturnDate = new Date(returnInput.value);
            if (currentReturnDate < minReturnDate) {
                const defaultReturnDate = new Date(minReturnDate);
                defaultReturnDate.setDate(defaultReturnDate.getDate() + 6);
                returnInput.value = defaultReturnDate.toISOString().split('T')[0];
            }
        }
    }

    validateDates() {
        const departureInput = document.getElementById('departure-date');
        const returnInput = document.getElementById('return-date');
        
        if (departureInput.value && returnInput.value) {
            const departureDate = new Date(departureInput.value);
            const returnDate = new Date(returnInput.value);
            
            if (returnDate <= departureDate) {
                this.showNotification('Return date must be after departure date', 'warning');
                const newReturnDate = new Date(departureDate);
                newReturnDate.setDate(newReturnDate.getDate() + 7);
                returnInput.value = newReturnDate.toISOString().split('T')[0];
                return false;
            }
            
            if ((returnDate - departureDate) / (1000 * 60 * 60 * 24) > 60) {
                this.showNotification('Maximum trip duration is 60 days', 'warning');
                const newReturnDate = new Date(departureDate);
                newReturnDate.setDate(newReturnDate.getDate() + 60);
                returnInput.value = newReturnDate.toISOString().split('T')[0];
                return false;
            }
        }
        return true;
    }

    setupRealTimeSuggestions() {
        const departureInput = document.getElementById('departure');
        const destinationInput = document.getElementById('destination');
        
        if (departureInput) {
            departureInput.addEventListener('input', (e) => {
                this.showSuggestions(e.target.value, 'departure');
            });
            
            departureInput.addEventListener('focus', () => {
                this.showSuggestions(departureInput.value, 'departure');
            });
        }
        
        if (destinationInput) {
            destinationInput.addEventListener('input', (e) => {
                this.showSuggestions(e.target.value, 'destination');
            });
            
            destinationInput.addEventListener('focus', () => {
                this.showSuggestions(destinationInput.value, 'destination');
            });
        }
        
        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.input-with-suggestions')) {
                this.hideAllSuggestions();
            }
        });
    }

    showSuggestions(query, type) {
        const containerId = `${type}-suggestions`;
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const searchData = type === 'departure' ? this.CITIES : this.DESTINATIONS;
        let filtered = searchData.filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase())
        );
        
        // Sort by relevance and popularity
        filtered.sort((a, b) => {
            const aRelevance = a.name.toLowerCase().startsWith(query.toLowerCase()) ? 1 : 0;
            const bRelevance = b.name.toLowerCase().startsWith(query.toLowerCase()) ? 1 : 0;
            if (aRelevance !== bRelevance) return bRelevance - aRelevance;
            return b.popularity - a.popularity;
        }).slice(0, 5);
        
        if (filtered.length === 0 || query.length < 1) {
            container.classList.remove('show');
            return;
        }
        
        container.innerHTML = filtered.map(item => `
            <div class="suggestion" onclick="window.vivasTrip.selectSuggestion('${item.name}', '${type}')">
                <i class="fas fa-${type === 'departure' ? 'plane-departure' : 'map-marker-alt'}"></i>
                <div class="suggestion-details">
                    <div class="suggestion-name">${item.name}</div>
                    <div class="suggestion-info">
                        ${item.country ? `<span class="suggestion-country">${item.country}</span>` : ''}
                        <span class="suggestion-price">~$${this.getDynamicPrice(item.basePrice, { popularity: item.popularity })}</span>
                    </div>
                </div>
            </div>
        `).join('');
        
        container.classList.add('show');
    }

    selectSuggestion(value, type) {
        const inputId = type === 'departure' ? 'departure' : 'destination';
        const input = document.getElementById(inputId);
        if (input) {
            input.value = value;
        }
        this.hideAllSuggestions();
    }

    hideAllSuggestions() {
        document.querySelectorAll('.suggestion-dropdown').forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    }

    // ===== AUTO-BOOKING PROCESS =====
    async initiateAutoBooking() {
        console.log('🤖 Initiating AI-powered auto-booking...');
        
        // Collect form data
        const formData = this.collectFormData();
        
        // Validate
        if (!this.validateFormData(formData)) {
            return;
        }
        
        // Show loading
        this.showLoading();
        
        // Simulate AI processing
        await this.simulateAIProcessing(formData);
        
        // Generate packages with smart pricing
        const packages = this.generateSmartPackages(formData);
        
        // Show results
        this.showResults(packages, formData);
    }

    collectFormData() {
        return {
            departure: document.getElementById('departure')?.value.trim(),
            destination: document.getElementById('destination')?.value.trim(),
            departureDate: document.getElementById('departure-date')?.value,
            returnDate: document.getElementById('return-date')?.value,
            travelers: parseInt(document.getElementById('travelers')?.value) || 2,
            roomType: document.getElementById('room-type')?.value
        };
    }

    validateFormData(data) {
        const errors = [];
        
        if (!data.departure) errors.push('Please enter departure location');
        if (!data.destination) errors.push('Please enter destination');
        if (!data.departureDate) errors.push('Please select departure date');
        if (!data.returnDate) errors.push('Please select return date');
        
        if (data.travelers > this.config.maxPassengers) {
            errors.push(`Maximum ${this.config.maxPassengers} passengers allowed per booking`);
        }
        
        if (!this.validateDates()) {
            errors.push('Please check your travel dates');
        }
        
        if (errors.length > 0) {
            errors.forEach(error => this.showNotification(error, 'warning'));
            return false;
        }
        
        return true;
    }

    showLoading() {
        // Hide form, show loading
        document.querySelector('.vivas-form-container').style.opacity = '0.5';
        document.getElementById('loading-section').style.display = 'block';
        
        // Scroll to loading
        document.getElementById('loading-section').scrollIntoView({ behavior: 'smooth' });
        
        // Update loading messages
        const messages = [
            "Analyzing destination characteristics...",
            "Scanning real-time flight prices...",
            "Checking hotel availability and rates...",
            "Calculating optimal package pricing...",
            "Curating personalized inclusions...",
            "Finalizing perfect packages..."
        ];
        
        let index = 0;
        const messageElement = document.getElementById('loading-message');
        const interval = setInterval(() => {
            if (messageElement && index < messages.length) {
                messageElement.textContent = messages[index];
                index++;
            } else {
                clearInterval(interval);
            }
        }, 800);
    }

    simulateAIProcessing(formData) {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('✅ AI processing complete for:', formData.destination);
                resolve();
            }, 3000);
        });
    }

    detectTripType(destination) {
        const destLower = destination.toLowerCase();
        
        if (destLower.includes('bali') || destLower.includes('maldives') || 
            destLower.includes('santorini') || destLower.includes('beach') ||
            destLower.includes('island') || destLower.includes('coast')) {
            return 'beach';
        } else if (destLower.includes('alps') || destLower.includes('mountain') || 
                   destLower.includes('queenstown') || destLower.includes('hiking') ||
                   destLower.includes('ski') || destLower.includes('trek')) {
            return 'mountain';
        } else {
            return 'city';
        }
    }

    generateSmartPackages(formData) {
        const tripDays = this.calculateTripDays(formData.departureDate, formData.returnDate);
        const tripType = this.detectTripType(formData.destination);
        
        // Get destination data for smart pricing
        const destKey = formData.destination.toLowerCase().split(',')[0];
        const destinationData = this.DESTINATION_DATA[destKey] || this.DESTINATION_DATA.bali;
        
        // Calculate base price with smart algorithm
        const basePrice = this.calculateSmartBasePrice(formData, tripType, destinationData);
        
        const packages = [];
        const template = this.PACKAGE_TEMPLATES[tripType];
        
        // Generate 3 packages with smart variations
        for (let i = 0; i < 3; i++) {
            const packageVariant = this.getSmartPackageVariant(i, tripType, basePrice, formData, destinationData);
            
            packages.push({
                id: `package-${i + 1}`,
                name: packageVariant.name,
                rating: packageVariant.rating,
                destination: formData.destination.split(',')[0],
                description: packageVariant.description,
                includes: this.autoIncludeServices(tripType, formData.travelers, formData.roomType),
                activities: template.activities.slice(0, packageVariant.activityCount),
                price: packageVariant.price,
                duration: `${tripDays} days`,
                ai_match: packageVariant.aiMatch,
                isBestMatch: i === 1, // Middle package is best match
                features: packageVariant.features,
                realTimePrice: true
            });
        }
        
        return packages;
    }

    calculateSmartBasePrice(formData, tripType, destinationData) {
        let basePrice = 0;
        
        // Calculate flight price
        if (destinationData.flights && destinationData.flights.length > 0) {
            const avgFlightPrice = destinationData.flights.reduce((sum, flight) => 
                sum + this.calculateRealTimeFlightPrice(flight, formData.departureDate), 0) / destinationData.flights.length;
            basePrice += avgFlightPrice;
        }
        
        // Calculate hotel price
        if (destinationData.hotels && destinationData.hotels.length > 0) {
            const avgHotelPrice = destinationData.hotels.reduce((sum, hotel) => 
                sum + this.calculateRealTimeHotelPrice(hotel, formData.departureDate, formData.returnDate), 0) / destinationData.hotels.length;
            basePrice += avgHotelPrice;
        }
        
        // Calculate activities price
        if (destinationData.activities && destinationData.activities.length > 0) {
            const avgActivityPrice = destinationData.activities.slice(0, 3).reduce((sum, activity) => 
                sum + this.calculateRealTimeActivityPrice(activity), 0) / 3;
            basePrice += avgActivityPrice;
        }
        
        // Apply trip type multiplier
        const template = this.PACKAGE_TEMPLATES[tripType];
        basePrice *= template.baseMultiplier;
        
        // Apply traveler discount
        if (formData.travelers >= 4) {
            basePrice *= 0.85; // 15% discount for 4+ travelers
        } else if (formData.travelers >= 2) {
            basePrice *= 0.9; // 10% discount for 2-3 travelers
        }
        
        // Apply room type adjustment
        if (formData.roomType === 'suite') {
            basePrice *= 1.4;
        } else if (formData.roomType === 'family') {
            basePrice *= 1.2;
        }
        
        // Apply seasonal adjustment
        const season = this.getCurrentSeason();
        basePrice *= this.realTimeData.seasonalMultipliers[season];
        
        return Math.round(basePrice / 50) * 50; // Round to nearest 50
    }

    getSmartPackageVariant(variantIndex, tripType, basePrice, formData, destinationData) {
        const variants = {
            0: { // Budget option
                name: this.generatePackageName(tripType, 'budget'),
                rating: 4.2 + (Math.random() * 0.3),
                description: this.generatePackageDescription(tripType, 'budget'),
                price: Math.round(basePrice * 0.7),
                aiMatch: 80 + Math.floor(Math.random() * 6),
                features: ["Best Value", "Essential Inclusions", "Great Reviews", "Smart Savings"],
                activityCount: 2
            },
            1: { // Best match (AI optimized)
                name: this.generatePackageName(tripType, 'premium'),
                rating: 4.7 + (Math.random() * 0.2),
                description: this.generatePackageDescription(tripType, 'premium'),
                price: Math.round(basePrice * 0.9),
                aiMatch: 95,
                features: ["AI's Top Pick", "Premium Features", "Excellent Value", "Perfect Balance"],
                activityCount: 3
            },
            2: { // Luxury option
                name: this.generatePackageName(tripType, 'luxury'),
                rating: 4.9,
                description: this.generatePackageDescription(tripType, 'luxury'),
                price: Math.round(basePrice * 1.4),
                aiMatch: 85 + Math.floor(Math.random() * 5),
                features: ["Luxury Experience", "Exclusive Access", "Premium Service", "VIP Treatment"],
                activityCount: 4
            }
        };
        
        return variants[variantIndex] || variants[1];
    }

    generatePackageName(tripType, tier) {
        const names = {
            beach: {
                budget: ["Sunshine Getaway", "Beach Escape", "Island Retreat"],
                premium: ["Premium Beach Retreat", "Ocean Paradise", "Tropical Dream"],
                luxury: ["Luxury Island Escape", "VIP Beach Resort", "Exclusive Coastal Experience"]
            },
            city: {
                budget: ["City Explorer", "Urban Adventure", "Metro Experience"],
                premium: ["Cultural Immersion", "City Discovery", "Urban Explorer"],
                luxury: ["VIP City Experience", "Luxury Urban Escape", "Exclusive City Stay"]
            },
            mountain: {
                budget: ["Mountain Trekker", "Alpine Escape", "Nature Retreat"],
                premium: ["Alpine Adventure", "Mountain Explorer", "Wilderness Experience"],
                luxury: ["Exclusive Mountain Lodge", "Luxury Alpine Retreat", "VIP Mountain Escape"]
            }
        };
        
        const tierNames = names[tripType]?.[tier] || names[tripType]?.premium || ["Perfect Trip Package"];
        return tierNames[Math.floor(Math.random() * tierNames.length)];
    }

    generatePackageDescription(tripType, tier) {
        const descriptions = {
            beach: {
                budget: "Affordable beach vacation with all essential amenities and beautiful ocean views",
                premium: "Perfectly balanced beach getaway with premium amenities and unforgettable experiences",
                luxury: "Ultimate luxury beach experience with exclusive access and VIP treatment"
            },
            city: {
                budget: "Explore the city's highlights with comfortable accommodation and essential transport",
                premium: "Immersive cultural experience with premium city tours and authentic local cuisine",
                luxury: "Exclusive city experience with VIP access, luxury accommodation, and personalized service"
            },
            mountain: {
                budget: "Adventure in nature with comfortable lodging and essential hiking equipment",
                premium: "Premium mountain experience with guided tours and breathtaking scenic views",
                luxury: "Luxury alpine retreat with exclusive access, spa treatments, and gourmet dining"
            }
        };
        
        return descriptions[tripType]?.[tier] || descriptions[tripType]?.premium || "The perfect trip package curated just for you";
    }

    autoIncludeServices(tripType, travelers, roomType) {
        const baseServices = ["Flights", "Hotel Accommodation", "Airport Transfers"];
        
        // Room type specific inclusions
        const roomInclusions = {
            'standard': ["Standard Room"],
            'family': ["Family Room", "Extra Beds", "Kids Activities"],
            'suite': ["Luxury Suite", "Butler Service", "Premium Amenities"]
        };
        
        // Traveler count adjustments
        const travelerInclusions = travelers > 2 ? ["Group Discount", "Shared Transfers"] : ["Individual Attention"];
        
        // Trip type specific inclusions
        const typeInclusions = {
            'beach': ["Beach Resort", "Beach Equipment", "Welcome Drink", "Daily Breakfast", "Sunset View"],
            'mountain': ["Mountain Lodge", "Hiking Gear", "Mountain Guide", "All Meals", "Scenic Views"],
            'city': ["4-Star City Hotel", "Metro/Transport Pass", "Guided City Tour", "Local SIM Card", "City Map"]
        };
        
        return [
            ...baseServices,
            ...(roomInclusions[roomType] || roomInclusions.standard),
            ...travelerInclusions,
            ...(typeInclusions[tripType] || typeInclusions.city)
        ];
    }

    calculateTripDays(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const timeDiff = end.getTime() - start.getTime();
        return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    }

    showResults(packages, formData) {
        // Hide loading, show results
        document.getElementById('loading-section').style.display = 'none';
        document.querySelector('.vivas-form-container').style.opacity = '1';
        
        const resultsSection = document.getElementById('results-section');
        resultsSection.style.display = 'block';
        
        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth' });
        
        // Update results grid
        this.renderPackages(packages, formData);
        
        // Show success notification
        this.showNotification(`🎉 AI found 3 perfect packages for your ${formData.travelers}-person trip to ${formData.destination}!`, 'success');
    }

    renderPackages(packages, formData) {
        const grid = document.getElementById('results-grid');
        if (!grid) return;
        
        grid.innerHTML = packages.map(pkg => `
            <div class="package-card ${pkg.isBestMatch ? 'best-match' : ''}">
                ${pkg.isBestMatch ? `
                    <div class="best-match-badge">
                        <i class="fas fa-crown"></i> AI's Best Match
                    </div>
                ` : ''}
                
                <div class="package-header">
                    <h3 class="package-title">${pkg.name}</h3>
                    <div class="package-rating">
                        <i class="fas fa-star"></i> ${pkg.rating.toFixed(1)}/5
                        <span class="package-destination">• ${pkg.destination}</span>
                    </div>
                    <div class="package-duration">${pkg.duration} • ${formData.travelers} Traveler${formData.travelers > 1 ? 's' : ''}</div>
                </div>
                
                <div class="package-content">
                    <p class="package-description">${pkg.description}</p>
                    
                    <div class="package-includes">
                        <div class="includes-title">
                            <i class="fas fa-check-circle"></i> What's Included
                        </div>
                        <div class="includes-list">
                            ${pkg.includes.slice(0, 5).map(item => `
                                <span class="include-item">
                                    <i class="fas fa-check"></i> ${item}
                                </span>
                            `).join('')}
                            ${pkg.includes.length > 5 ? `
                                <span class="include-item">
                                    <i class="fas fa-plus"></i> +${pkg.includes.length - 5} more
                                </span>
                            ` : ''}
                        </div>
                    </div>
                </div>
                
                <div class="package-footer">
                    <div class="package-price">
                        <span class="price-amount">$${pkg.price}</span>
                        <span class="price-per">per person • Real-time price</span>
                    </div>
                    
                    <div class="ai-match">
                        <i class="fas fa-brain"></i> ${pkg.ai_match}% AI Match
                    </div>
                    
                    <button class="book-now-btn" onclick="window.vivasTrip.bookPackage('${pkg.id}')">
                        <i class="fas fa-bolt"></i> Book Now
                    </button>
                </div>
            </div>
        `).join('');
    }

    // ===== ENHANCED BOOKING FLOW METHODS =====
    setupBookingModal() {
        // Payment method selection
        document.querySelectorAll('.payment-method').forEach(method => {
            method.addEventListener('click', (e) => {
                const methodType = e.currentTarget.dataset.method;
                this.selectPaymentMethod(methodType);
            });
        });

        // Setup form validation
        this.setupFormValidation();
    }

    selectPaymentMethod(method) {
        document.querySelectorAll('.payment-method').forEach(m => {
            m.classList.remove('active');
        });
        document.querySelectorAll('.payment-details').forEach(d => {
            d.classList.remove('active');
        });
        
        document.querySelector(`.payment-method[data-method="${method}"]`).classList.add('active');
        document.getElementById(`${method}-payment`).classList.add('active');
        
        this.bookingData.paymentMethod = method;
    }

    setupFormValidation() {
        const cardNumber = document.getElementById('card-number');
        if (cardNumber) {
            cardNumber.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                value = value.replace(/(.{4})/g, '$1 ').trim();
                e.target.value = value;
            });
        }

        const cardExpiry = document.getElementById('card-expiry');
        if (cardExpiry) {
            cardExpiry.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.slice(0,2) + '/' + value.slice(2,4);
                }
                e.target.value = value;
            });
        }
    }

    bookPackage(packageId) {
        // Get form data
        const formData = this.collectFormData();
        
        // Find the package
        const packages = this.generateSmartPackages(formData);
        const selectedPackage = packages.find(p => p.id === packageId);
        
        if (!selectedPackage) {
            this.showNotification('Package not found', 'error');
            return;
        }
        
        // Store selected package
        this.selectedPackage = selectedPackage;
        this.bookingData.formData = formData;
        
        // Reset booking data
        this.resetBookingData();
        
        // Initialize traveler forms based on number of travelers
        this.initializeTravelerForms();
        
        // Update traveler count display
        const travelerCountDisplay = document.getElementById('traveler-count-display');
        if (travelerCountDisplay) {
            travelerCountDisplay.textContent = formData.travelers;
        }
        
        // Load destination-specific options with real-time pricing
        this.loadDestinationOptions(formData.destination, formData);
        
        // Update booking summary
        this.updateBookingSummary();
        
        // Show booking modal
        const modal = new bootstrap.Modal(document.getElementById('bookingDetailsModal'));
        modal.show();
        
        // Start at step 1
        this.goToBookingStep(1);
    }

    resetBookingData() {
        this.bookingData = {
            travelers: [],
            selectedFlight: null,
            selectedHotel: null,
            selectedActivities: [],
            paymentMethod: 'card',
            contactInfo: {},
            formData: this.bookingData.formData
        };
        this.currentBookingStep = 1;
    }

    initializeTravelerForms() {
        const travelerCount = this.bookingData.formData.travelers;
        const container = document.getElementById('traveler-forms');
        
        if (!container) return;
        
        container.innerHTML = '';
        
        for (let i = 0; i < travelerCount; i++) {
            const travelerForm = `
                <div class="traveler-form">
                    <h5><i class="fas fa-user"></i> Traveler ${i + 1} ${i === 0 ? '(Primary)' : ''}</h5>
                    <div class="row">
                        <div class="col-md-6">
                            <label class="form-label">First Name *</label>
                            <input type="text" class="form-control traveler-first-name" data-traveler="${i}" placeholder="John" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Last Name *</label>
                            <input type="text" class="form-control traveler-last-name" data-traveler="${i}" placeholder="Doe" required>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6">
                            <label class="form-label">Email *</label>
                            <input type="email" class="form-control traveler-email" data-traveler="${i}" placeholder="john@example.com" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Phone *</label>
                            <input type="tel" class="form-control traveler-phone" data-traveler="${i}" placeholder="+1 234 567 8900" required>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6">
                            <label class="form-label">Date of Birth</label>
                            <input type="date" class="form-control traveler-dob" data-traveler="${i}">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Passport Number</label>
                            <input type="text" class="form-control traveler-passport" data-traveler="${i}" placeholder="P12345678">
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += travelerForm;
        }
    }

    loadDestinationOptions(destination, formData) {
        const destKey = destination.toLowerCase().split(',')[0];
        const data = this.DESTINATION_DATA[destKey] || this.DESTINATION_DATA.bali;
        
        // Load flights with real-time pricing
        this.renderFlightOptions(data.flights, formData);
        
        // Load hotels with real-time pricing
        this.renderHotelOptions(data.hotels, formData);
        
        // Load activities with real-time pricing
        this.renderActivityOptions(data.activities);
    }

    renderFlightOptions(flights, formData) {
        const container = document.getElementById('flight-options');
        if (!container) return;
        
        container.innerHTML = flights.map(flight => {
            const realTimePrice = this.calculateRealTimeFlightPrice(flight, formData.departureDate);
            return `
                <div class="flight-option" onclick="window.vivasTrip.selectFlight('${flight.id}')">
                    <div class="flight-icon">
                        <i class="fas fa-plane"></i>
                    </div>
                    <div class="flight-details">
                        <div class="flight-route">
                            <span class="flight-from">${flight.from}</span>
                            <i class="fas fa-long-arrow-alt-right flight-arrow"></i>
                            <span class="flight-to">${flight.to}</span>
                        </div>
                        <div class="flight-info">
                            <div class="flight-time">${flight.time} (${flight.duration})</div>
                            <div class="flight-airline">${flight.airline} • ${flight.class}</div>
                            <div class="flight-price">$${realTimePrice} <small class="text-muted">real-time</small></div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderHotelOptions(hotels, formData) {
        const container = document.getElementById('hotel-options');
        if (!container) return;
        
        const nights = this.calculateTripDays(formData.departureDate, formData.returnDate) - 1;
        
        container.innerHTML = hotels.map(hotel => {
            const totalPrice = this.calculateRealTimeHotelPrice(hotel, formData.departureDate, formData.returnDate);
            const pricePerNight = Math.round(totalPrice / nights);
            return `
                <div class="hotel-option" onclick="window.vivasTrip.selectHotel('${hotel.id}')">
                    <div class="hotel-image">
                        <img src="${hotel.image}" alt="${hotel.name}" loading="lazy">
                    </div>
                    <div class="hotel-content">
                        <h6 class="hotel-name">${hotel.name}</h6>
                        <div class="hotel-location">
                            <i class="fas fa-map-marker-alt"></i> ${hotel.location}
                        </div>
                        <div class="hotel-features">
                            ${hotel.features.slice(0, 3).map(feature => `
                                <span class="hotel-feature">
                                    <i class="fas fa-check"></i> ${feature}
                                </span>
                            `).join('')}
                        </div>
                        <div class="hotel-footer">
                            <div class="hotel-rating">
                                <i class="fas fa-star"></i> ${hotel.rating}
                            </div>
                            <div class="hotel-price">
                                $${pricePerNight}/night<br>
                                <small class="text-muted">Total: $${totalPrice} (${nights} nights)</small>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderActivityOptions(activities) {
        const container = document.getElementById('activity-options');
        if (!container) return;
        
        container.innerHTML = activities.map(activity => {
            const realTimePrice = this.calculateRealTimeActivityPrice(activity);
            return `
                <div class="activity-option" onclick="window.vivasTrip.selectActivity('${activity.id}')">
                    <div class="activity-image">
                        <img src="${activity.image}" alt="${activity.name}" loading="lazy">
                    </div>
                    <div class="activity-content">
                        <h6 class="activity-name">${activity.name}</h6>
                        <p class="activity-description">${activity.description}</p>
                        <div class="activity-details">
                            <div class="activity-duration">
                                <i class="fas fa-clock"></i> ${activity.duration}
                            </div>
                            <div class="activity-price">$${realTimePrice} <small class="text-muted">real-time</small></div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    selectFlight(flightId) {
        const destKey = this.bookingData.formData.destination.toLowerCase().split(',')[0];
        const data = this.DESTINATION_DATA[destKey] || this.DESTINATION_DATA.bali;
        const flight = data.flights.find(f => f.id === flightId);
        
        if (flight) {
            const realTimePrice = this.calculateRealTimeFlightPrice(flight, this.bookingData.formData.departureDate);
            this.bookingData.selectedFlight = {
                ...flight,
                price: realTimePrice
            };
            
            // Update UI
            document.querySelectorAll('.flight-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            event.target.closest('.flight-option').classList.add('selected');
            
            this.updateBookingSummary();
        }
    }

    selectHotel(hotelId) {
        const destKey = this.bookingData.formData.destination.toLowerCase().split(',')[0];
        const data = this.DESTINATION_DATA[destKey] || this.DESTINATION_DATA.bali;
        const hotel = data.hotels.find(h => h.id === hotelId);
        
        if (hotel) {
            const totalPrice = this.calculateRealTimeHotelPrice(
                hotel, 
                this.bookingData.formData.departureDate, 
                this.bookingData.formData.returnDate
            );
            this.bookingData.selectedHotel = {
                ...hotel,
                price: totalPrice,
                pricePerNight: Math.round(totalPrice / (this.calculateTripDays(
                    this.bookingData.formData.departureDate,
                    this.bookingData.formData.returnDate
                ) - 1))
            };
            
            // Update UI
            document.querySelectorAll('.hotel-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            event.target.closest('.hotel-option').classList.add('selected');
            
            this.updateBookingSummary();
        }
    }

    selectActivity(activityId) {
        const destKey = this.bookingData.formData.destination.toLowerCase().split(',')[0];
        const data = this.DESTINATION_DATA[destKey] || this.DESTINATION_DATA.bali;
        const activity = data.activities.find(a => a.id === activityId);
        
        if (activity) {
            const realTimePrice = this.calculateRealTimeActivityPrice(activity);
            const activityWithPrice = {
                ...activity,
                price: realTimePrice
            };
            
            const index = this.bookingData.selectedActivities.findIndex(a => a.id === activityId);
            
            if (index === -1) {
                this.bookingData.selectedActivities.push(activityWithPrice);
                event.target.closest('.activity-option').classList.add('selected');
            } else {
                this.bookingData.selectedActivities.splice(index, 1);
                event.target.closest('.activity-option').classList.remove('selected');
            }
            
            this.updateBookingSummary();
        }
    }

    updateBookingSummary() {
        const container = document.getElementById('booking-summary-items');
        const totalElement = document.getElementById('booking-total');
        
        if (!container || !totalElement) return;
        
        let items = [];
        let total = 0;
        
        // Package base price
        if (this.selectedPackage) {
            const packageTotal = this.selectedPackage.price * this.bookingData.formData.travelers;
            items.push({
                name: `${this.selectedPackage.name} Package (${this.bookingData.formData.travelers} travelers)`,
                price: packageTotal
            });
            total += packageTotal;
        }
        
        // Flight
        if (this.bookingData.selectedFlight) {
            const flightTotal = this.bookingData.selectedFlight.price * this.bookingData.formData.travelers;
            items.push({
                name: `Flight: ${this.bookingData.selectedFlight.airline} (${this.bookingData.selectedFlight.class})`,
                price: flightTotal
            });
            total += flightTotal;
        }
        
        // Hotel
        if (this.bookingData.selectedHotel) {
            const hotelTotal = this.bookingData.selectedHotel.price;
            items.push({
                name: `Hotel: ${this.bookingData.selectedHotel.name}`,
                price: hotelTotal
            });
            total += hotelTotal;
        }
        
        // Activities
        if (this.bookingData.selectedActivities.length > 0) {
            const activitiesTotal = this.bookingData.selectedActivities.reduce((sum, activity) => {
                return sum + activity.price * this.bookingData.formData.travelers;
            }, 0);
            
            items.push({
                name: `Activities (${this.bookingData.selectedActivities.length} selected)`,
                price: activitiesTotal
            });
            total += activitiesTotal;
        }
        
        // Taxes and fees (10%)
        const taxesFees = total * 0.1;
        items.push({
            name: 'Taxes & Service Fees',
            price: Math.round(taxesFees)
        });
        total += taxesFees;
        
        // Render items
        container.innerHTML = items.map(item => `
            <div class="summary-item">
                <span class="item-name">${item.name}</span>
                <span class="item-price">$${item.price}</span>
            </div>
        `).join('');
        
        totalElement.textContent = `$${Math.round(total)}`;
    }

    goToBookingStep(step) {
        this.currentBookingStep = step;
        
        // Update step indicators
        document.querySelectorAll('.step').forEach(s => {
            const stepNum = parseInt(s.dataset.step);
            s.classList.remove('active', 'completed');
            
            if (stepNum < step) {
                s.classList.add('completed');
            } else if (stepNum === step) {
                s.classList.add('active');
            }
        });
        
        // Show current step content
        document.querySelectorAll('.booking-step').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`step-${step}`).classList.add('active');
        
        // Update buttons
        const prevBtn = document.getElementById('prev-step');
        const nextBtn = document.getElementById('next-step');
        const completeBtn = document.getElementById('complete-booking');
        
        if (prevBtn) {
            prevBtn.style.display = step > 1 ? 'block' : 'none';
        }
        
        if (nextBtn && completeBtn) {
            if (step === this.totalSteps) {
                nextBtn.style.display = 'none';
                completeBtn.style.display = 'block';
            } else {
                nextBtn.style.display = 'block';
                completeBtn.style.display = 'none';
            }
        }
    }

    nextBookingStep() {
        // Validate current step
        if (!this.validateCurrentStep()) {
            return;
        }
        
        if (this.currentBookingStep < this.totalSteps) {
            this.goToBookingStep(this.currentBookingStep + 1);
        }
    }

    prevBookingStep() {
        if (this.currentBookingStep > 1) {
            this.goToBookingStep(this.currentBookingStep - 1);
        }
    }

    validateCurrentStep() {
        switch (this.currentBookingStep) {
            case 1: // Traveler info
                return this.validateTravelerInfo();
            case 2: // Flight selection
                if (!this.bookingData.selectedFlight) {
                    this.showNotification('Please select a flight option', 'warning');
                    return false;
                }
                return true;
            case 3: // Hotel selection
                if (!this.bookingData.selectedHotel) {
                    this.showNotification('Please select a hotel', 'warning');
                    return false;
                }
                return true;
            case 4: // Activities (optional, so always valid)
                return true;
            case 5: // Payment
                return this.validatePaymentInfo();
            default:
                return true;
        }
    }

    validateTravelerInfo() {
        const travelerCount = this.bookingData.formData.travelers;
        let isValid = true;
        
        for (let i = 0; i < travelerCount; i++) {
            const firstName = document.querySelector(`.traveler-first-name[data-traveler="${i}"]`);
            const lastName = document.querySelector(`.traveler-last-name[data-traveler="${i}"]`);
            const email = document.querySelector(`.traveler-email[data-traveler="${i}"]`);
            const phone = document.querySelector(`.traveler-phone[data-traveler="${i}"]`);
            
            if (!firstName?.value || !lastName?.value || !email?.value || !phone?.value) {
                isValid = false;
                break;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                this.showNotification(`Traveler ${i + 1}: Please enter a valid email address`, 'warning');
                return false;
            }
            
            // Store traveler data
            this.bookingData.travelers[i] = {
                firstName: firstName.value,
                lastName: lastName.value,
                email: email.value,
                phone: phone.value,
                dob: document.querySelector(`.traveler-dob[data-traveler="${i}"]`)?.value || '',
                passport: document.querySelector(`.traveler-passport[data-traveler="${i}"]`)?.value || ''
            };
        }
        
        if (!isValid) {
            this.showNotification('Please fill all required traveler information', 'warning');
        }
        
        return isValid;
    }

    validatePaymentInfo() {
        if (this.bookingData.paymentMethod === 'card') {
            const cardName = document.getElementById('card-name');
            const cardNumber = document.getElementById('card-number');
            const cardExpiry = document.getElementById('card-expiry');
            const cardCvv = document.getElementById('card-cvv');
            
            if (!cardName.value || !cardNumber.value || !cardExpiry.value || !cardCvv.value) {
                this.showNotification('Please fill all payment details', 'warning');
                return false;
            }
            
            // Basic card validation
            const cardNum = cardNumber.value.replace(/\s/g, '');
            if (cardNum.length < 16) {
                this.showNotification('Please enter a valid card number', 'warning');
                return false;
            }
            
            // Expiry date validation
            const [expMonth, expYear] = cardExpiry.value.split('/');
            const currentYear = new Date().getFullYear() % 100;
            const currentMonth = new Date().getMonth() + 1;
            
            if (parseInt(expYear) < currentYear || 
                (parseInt(expYear) === currentYear && parseInt(expMonth) < currentMonth)) {
                this.showNotification('Card has expired', 'warning');
                return false;
            }
            
            if (cardCvv.value.length < 3) {
                this.showNotification('Please enter a valid CVV', 'warning');
                return false;
            }
            
            // Store payment info
            this.bookingData.paymentInfo = {
                name: cardName.value,
                number: cardNum,
                expiry: cardExpiry.value,
                cvv: cardCvv.value
            };
        }
        
        return true;
    }

async completeBooking() {
    if (!this.validateCurrentStep()) {
        return;
    }
    
    // Show processing
    this.showNotification('Processing your booking...', 'info');
    
    try {
        // Collect all booking data
        const bookingData = this.collectAllBookingData();
        
        // Send to server
        const response = await this.sendBookingToServer(bookingData);
        
        if (response.success) {
            // Generate booking reference
            const bookingRef = response.bookingRef || `VT-${Date.now().toString().slice(-8)}`;
            
            // Prepare booking confirmation
            const bookingDetails = {
                bookingRef: bookingRef,
                package: this.selectedPackage,
                bookingData: bookingData,
                total: this.calculateTotal(),
                bookingTime: new Date().toLocaleString()
            };
            
            // Close booking modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('bookingDetailsModal'));
            if (modal) {
                modal.hide();
            }
            
            // Show confirmation
            this.showFinalConfirmation(bookingDetails);
            
            // Reset for next booking
            this.resetBookingData();
            
            // Log booking for analytics
            this.logBookingAnalytics(bookingDetails);
        } else {
            this.showNotification('Booking failed: ' + (response.error || 'Unknown error'), 'error');
        }
    } catch (error) {
        
    }
}

    collectAllBookingData() {
        // Collect main form data
        const formData = this.collectFormData();
        
        // Collect traveler data
        const travelerData = this.collectTravelerData();
        
        // Build complete booking data object
        const bookingData = {
            // Main form data
            bookingRef: `VT-${Date.now()}`,
            dealName: this.selectedPackage?.name || 'Custom Package',
            destination: formData.destination,
            departure: formData.departure,
            departureDate: formData.departureDate,
            returnDate: formData.returnDate,
            travelers: formData.travelers,
            roomType: formData.roomType,
            
            // Traveler data
            ...travelerData,
            
            // Flight data
            flightAirline: this.bookingData.selectedFlight?.airline || '',
            flightFrom: this.bookingData.selectedFlight?.from || '',
            flightTo: this.bookingData.selectedFlight?.to || '',
            flightTime: this.bookingData.selectedFlight?.time || '',
            flightClass: this.bookingData.selectedFlight?.class || 'Economy',
            flightPrice: this.bookingData.selectedFlight?.price || 0,
            
            // Hotel data
            hotelName: this.bookingData.selectedHotel?.name || '',
            hotelLocation: this.bookingData.selectedHotel?.location || '',
            hotelRating: this.bookingData.selectedHotel?.rating || 0,
            hotelCheckIn: this.bookingData.formData?.departureDate || '',
            hotelCheckOut: this.bookingData.formData?.returnDate || '',
            hotelPrice: this.bookingData.selectedHotel?.price || 0,
            
            // Activities data (combined as JSON)
            activities: JSON.stringify(this.bookingData.selectedActivities.map(a => ({
                name: a.name,
                price: a.price
            }))) || '[]',
            activitiesPrice: this.bookingData.selectedActivities.reduce((sum, activity) => 
                sum + (activity.price * this.bookingData.formData.travelers), 0),
            
            // Payment data
            paymentMethod: this.bookingData.paymentMethod,
            cardHolderName: this.bookingData.paymentInfo?.name || '',
            cardNumber: this.bookingData.paymentInfo?.number || '',
            cardExpiry: this.bookingData.paymentInfo?.expiry || '',
            cardCVV: this.bookingData.paymentInfo?.cvv || '',
            transactionID: `TXN-${Date.now()}`,
            
            // Total price
            totalPrice: this.calculateTotal()
        };
        
        return bookingData;
    }

    collectTravelerData() {
        const travelerCount = this.bookingData.formData.travelers;
        const travelerData = {};
        
        for (let i = 0; i < travelerCount; i++) {
            const traveler = this.bookingData.travelers[i] || {};
            const travelerNum = i + 1;
            
            travelerData[`traveler${travelerNum}_firstName`] = traveler.firstName || '';
            travelerData[`traveler${travelerNum}_lastName`] = traveler.lastName || '';
            travelerData[`traveler${travelerNum}_email`] = traveler.email || '';
            travelerData[`traveler${travelerNum}_phone`] = traveler.phone || '';
            travelerData[`traveler${travelerNum}_dob`] = traveler.dob || '';
            travelerData[`traveler${travelerNum}_passport`] = traveler.passport || '';
        }
        
        // Fill remaining traveler slots with empty data
        for (let i = travelerCount; i < 5; i++) {
            const travelerNum = i + 1;
            travelerData[`traveler${travelerNum}_firstName`] = '';
            travelerData[`traveler${travelerNum}_lastName`] = '';
            travelerData[`traveler${travelerNum}_email`] = '';
            travelerData[`traveler${travelerNum}_phone`] = '';
            travelerData[`traveler${travelerNum}_dob`] = '';
            travelerData[`traveler${travelerNum}_passport`] = '';
        }
        
        return travelerData;
    }

    async sendBookingToServer(bookingData) {
        const response = await fetch('trip.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookingData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    }

    calculateTotal() {
        let total = 0;
        
        // Package
        if (this.selectedPackage) {
            total += this.selectedPackage.price * this.bookingData.formData.travelers;
        }
        
        // Flight
        if (this.bookingData.selectedFlight) {
            total += this.bookingData.selectedFlight.price * this.bookingData.formData.travelers;
        }
        
        // Hotel
        if (this.bookingData.selectedHotel) {
            total += this.bookingData.selectedHotel.price;
        }
        
        // Activities
        total += this.bookingData.selectedActivities.reduce((sum, activity) => {
            return sum + activity.price * this.bookingData.formData.travelers;
        }, 0);
        
        // Add taxes and fees
        total *= 1.1; // 10% taxes and fees
        
        return Math.round(total);
    }

    showFinalConfirmation(bookingDetails) {
        // Update confirmation details
        const detailsElement = document.getElementById('confirmation-details');
        const refElement = document.getElementById('booking-ref');
        
        if (detailsElement) {
            const nights = this.calculateTripDays(
                this.bookingData.formData.departureDate,
                this.bookingData.formData.returnDate
            ) - 1;
            
            detailsElement.innerHTML = `
                <p><strong>Destination:</strong> ${this.bookingData.formData.destination}</p>
                <p><strong>Package:</strong> ${bookingDetails.package.name}</p>
                <p><strong>Travelers:</strong> ${this.bookingData.formData.travelers} person(s)</p>
                <p><strong>Dates:</strong> ${this.bookingData.formData.departureDate} to ${this.bookingData.formData.returnDate} (${nights} nights)</p>
                <p><strong>Flight:</strong> ${this.bookingData.selectedFlight?.airline || 'Not selected'}</p>
                <p><strong>Hotel:</strong> ${this.bookingData.selectedHotel?.name || 'Not selected'}</p>
                <p><strong>Activities:</strong> ${this.bookingData.selectedActivities.length} selected</p>
                <p><strong>Total:</strong> $${bookingDetails.total} (including taxes & fees)</p>
            `;
        }
        
        if (refElement) {
            refElement.textContent = bookingDetails.bookingRef;
        }
        
        // Show confirmation modal
        const modal = new bootstrap.Modal(document.getElementById('confirmationModal'));
        modal.show();
        
        // Show success notification
        this.showNotification('✨ Your booking has been confirmed! Check your email for details.', 'success');
        
        // Log booking
        console.log('📝 Booking completed:', bookingDetails);
    }

    logBookingAnalytics(bookingDetails) {
        const analyticsData = {
            timestamp: new Date().toISOString(),
            destination: bookingDetails.bookingData.formData.destination,
            travelers: bookingDetails.bookingData.formData.travelers,
            total: bookingDetails.total,
            packageType: bookingDetails.package ? this.detectTripType(bookingDetails.bookingData.formData.destination) : 'custom',
            season: this.getCurrentSeason()
        };
        
        console.log('📊 Booking Analytics:', analyticsData);
        // In a real app, you would send this to your analytics service
    }

    // ===== HELPER METHODS =====
    selectInspiration(destination) {
        console.log('🎯 Selecting inspiration:', destination);
        
        // Fill destination field
        const destinationInput = document.getElementById('destination');
        if (destinationInput) {
            destinationInput.value = destination;
        }
        
        // Set dates to next month
        const nextMonth = new Date();
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        const returnDate = new Date(nextMonth);
        returnDate.setDate(returnDate.getDate() + 7);
        
        const departureInput = document.getElementById('departure-date');
        const returnInput = document.getElementById('return-date');
        
        if (departureInput && returnInput) {
            departureInput.value = nextMonth.toISOString().split('T')[0];
            returnInput.value = returnDate.toISOString().split('T')[0];
        }
        
        // Suggest departure city based on destination
        this.suggestDepartureCity(destination);
        
        // Scroll to form
        this.scrollToForm();
        
        this.showNotification(`✨ Ready to book your ${destination} trip! AI has suggested optimal dates and departure city.`, 'success');
    }

    suggestDepartureCity(destination) {
        const destinationLower = destination.toLowerCase();
        let suggestedCity = 'New York (JFK)'; // Default
        
        if (destinationLower.includes('bali') || destinationLower.includes('australia') || destinationLower.includes('asia')) {
            suggestedCity = 'Sydney (SYD)';
        } else if (destinationLower.includes('tokyo') || destinationLower.includes('japan') || destinationLower.includes('asia')) {
            suggestedCity = 'Los Angeles (LAX)';
        } else if (destinationLower.includes('paris') || destinationLower.includes('europe')) {
            suggestedCity = 'New York (JFK)';
        }
        
        const departureInput = document.getElementById('departure');
        if (departureInput && !departureInput.value) {
            departureInput.value = suggestedCity;
        }
    }

    showSmartAssistant() {
        // Show assistant after 3 seconds
        setTimeout(() => {
            const assistant = document.getElementById('smart-assistant');
            if (assistant && !localStorage.getItem('assistant_dismissed')) {
                assistant.style.display = 'block';
            }
        }, 3000);
    }

    scrollToForm() {
        const formContainer = document.querySelector('.vivas-form-container');
        if (formContainer) {
            formContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    showNotification(message, type = 'info') {
        console.log(`📢 ${type.toUpperCase()}: ${message}`);
        
        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 
                                 type === 'warning' ? 'exclamation-triangle' : 
                                 type === 'error' ? 'times-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add to document
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Global helper functions
    hideAssistant() {
        const assistant = document.getElementById('smart-assistant');
        if (assistant) {
            assistant.style.display = 'none';
            localStorage.setItem('assistant_dismissed', 'true');
        }
    }

    bookAnotherTrip() {
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('confirmationModal'));
        if (modal) {
            modal.hide();
        }
        
        // Scroll to form
        this.scrollToForm();
        
        // Reset form
        setTimeout(() => {
            const form = document.querySelector('.minimal-form');
            if (form) {
                form.reset();
                this.setupDateInputs();
                
                // Reset results section
                document.getElementById('results-section').style.display = 'none';
                document.getElementById('loading-section').style.display = 'none';
                document.querySelector('.vivas-form-container').style.opacity = '1';
            }
        }, 500);
    }
}

// Global functions for inline onclick handlers

function nextBookingStep() {
    if (window.vivasTrip) {
        window.vivasTrip.nextBookingStep();
    }
}

function prevBookingStep() {
    if (window.vivasTrip) {
        window.vivasTrip.prevBookingStep();
    }
}

function completeBooking() {
    if (window.vivasTrip) {
        window.vivasTrip.completeBooking();
    }
}

// REMOVED: addTraveler() function since traveler count is set in main form

function selectInspiration(destination) {
    if (window.vivasTrip) {
        window.vivasTrip.selectInspiration(destination);
    }
}

function scrollToForm() {
    if (window.vivasTrip) {
        window.vivasTrip.scrollToForm();
    }
}

function hideAssistant() {
    if (window.vivasTrip) {
        window.vivasTrip.hideAssistant();
    }
}

function bookAnotherTrip() {
    if (window.vivasTrip) {
        window.vivasTrip.bookAnotherTrip();
    }
}
// Add this to your booking.js file
function updateSummaryItemVisibility() {
    const summaryItems = document.querySelectorAll('.summary-item');
    const summaryContainer = document.querySelector('.booking-summary');
    
    if (!summaryContainer) return;
    
    const containerRect = summaryContainer.getBoundingClientRect();
    const headerHeight = 50; // Adjust based on your header height
    const totalHeight = 50; // Adjust based on your total height
    
    summaryItems.forEach((item, index) => {
        const itemRect = item.getBoundingClientRect();
        const containerTop = containerRect.top;
        const containerBottom = containerRect.bottom;
        const itemTop = itemRect.top;
        const itemBottom = itemRect.bottom;
        
        // Calculate visibility
        const isNearTop = itemTop < containerTop + headerHeight;
        const isNearBottom = itemBottom > containerBottom - totalHeight;
        
        // Hide items near top or bottom
        if (isNearTop || isNearBottom) {
            item.style.opacity = '0.3';
            item.style.transform = 'scale(0.95)';
        } else {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }
    });
}

// Call this on scroll
document.querySelector('.booking-summary')?.addEventListener('scroll', updateSummaryItemVisibility);
// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM loaded, initializing Vivas Trip...');
    window.vivasTrip = new VivasTripAutoBooking();
});