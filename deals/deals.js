destinationsData = [
    // ==================== BEACH HOLIDAYS (10) ====================
    {
        id: 1,
        title: "Maldives Overwater Villa Escape",
        location: "North Malé Atoll, Maldives",
        image: "https://images.unsplash.com/photo-1589924049208-a12a71e1a8f2?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "7-day luxury stay in a private overwater villa with glass floors, personal butler, and direct lagoon access. Experience sunset dolphin cruises and underwater dining.",
        category: "beach",
        duration: "7 Days",
        groupSize: "2 People",
        difficulty: "Relaxing",
        rating: 4.9,
        reviews: 523,
        price: 3499,
        discount: 4199,
        perPerson: true,
        badge: "Best Seller",
        tags: ["Overwater Villa", "Private Pool", "Snorkeling", "Spa", "Romantic"],
        inclusions: ["Seaplane Transfers", "Overwater Sunset Villa", "Gourmet Dining", "Daily Spa Credits", "Snorkeling Equipment"],
        highlights: ["Private Sandbank Picnic", "Manta Ray Snorkeling", "Underwater Restaurant", "Sunset Cruise", "Stargazing from Villa"]
    },
    {
        id: 2,
        title: "Bali Beach & Temple Retreat",
        location: "Uluwatu, Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1709166796815-c374ca296df1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QmFsaSUyMEJlYWNoJTIwJTI2JTIwVGVtcGxlJTIwUmV0cmVhdHxlbnwwfHwwfHx8MA%3D%3D",
        description: "10-day journey combining Bali's spiritual temples with volcanic black sand beaches. Practice sunrise yoga and explore sacred water temples.",
        category: "beach",
        duration: "10 Days",
        groupSize: "2-4 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 312,
        price: 2299,
        discount: 2799,
        perPerson: true,
        badge: "Wellness",
        tags: ["Yoga", "Temples", "Volcanic Beach", "Culture", "Wellness"],
        inclusions: ["Villa Accommodation", "Organic Meals", "Daily Yoga Sessions", "Temple Visits", "Private Driver"],
        highlights: ["Uluwatu Temple Sunset", "Padang Padang Beach", "Traditional Healing", "Rice Terrace Cycling", "Monkey Forest"]
    },
    {
        id: 3,
        title: "Thailand Island Hopping Adventure",
        location: "Phi Phi Islands, Thailand",
        image: "https://images.unsplash.com/photo-1753591746937-3c2065ae8102?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "14-day adventure exploring Thailand's Andaman Sea islands. Discover limestone cliffs, hidden lagoons, and vibrant marine life.",
        category: "beach",
        duration: "14 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 289,
        price: 2799,
        discount: 3399,
        perPerson: true,
        badge: "Adventure",
        tags: ["Island Hopping", "Kayaking", "Thai Cuisine", "National Parks", "Snorkeling"],
        inclusions: ["Beachfront Bungalows", "Speedboat Transfers", "PADI Certification", "Park Entry Fees", "Local Guide"],
        highlights: ["Maya Bay Exploration", "Phi Phi Viewpoint", "Railay Beach Climbing", "Hong Island Lagoon", "Thai Cooking Class"]
    },
    {
        id: 4,
        title: "Santorini Cliffside Experience",
        location: "Santorini, Greece",
        image: "https://images.unsplash.com/photo-1660172569372-1ae9ec61a438?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "12-day journey through Greece's iconic island with caldera views, sunset cruises, and traditional Greek hospitality.",
        category: "beach",
        duration: "12 Days",
        groupSize: "2-4 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 267,
        price: 3199,
        discount: 3799,
        perPerson: true,
        badge: "Romantic",
        tags: ["Caldera Views", "Sunset", "Greek Food", "Swimming", "Photography"],
        inclusions: ["Cliffside Hotel", "Catamaran Cruise", "Wine Tasting", "Archaeological Sites", "Transportation"],
        highlights: ["Oia Sunset Views", "Red Beach Swimming", "Ancient Akrotiri", "Volcano Hot Springs", "Greek Dance Lesson"]
    },
    {
        id: 5,
        title: "Barbados All-Inclusive Luxury",
        location: "St. James, Barbados",
        image: "https://images.unsplash.com/photo-1626023523650-f9fe5e85cacc?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "8 days of premium all-inclusive relaxation at Barbados' exclusive resort with gourmet dining and Caribbean watersports.",
        category: "beach",
        duration: "8 Days",
        groupSize: "2 People",
        difficulty: "Relaxing",
        rating: 4.9,
        reviews: 245,
        price: 3799,
        discount: 4499,
        perPerson: true,
        badge: "Luxury",
        tags: ["All-Inclusive", "Gourmet", "Rum Tasting", "Watersports", "Caribbean"],
        inclusions: ["Oceanfront Suite", "Unlimited Dining", "Spa Treatments", "Catamaran Charter", "Golf Access"],
        highlights: ["Swimming with Turtles", "Rum Distillery Tour", "Oistins Fish Fry", "Sunset Sail", "Private Dinner"]
    },
    {
        id: 6,
        title: "Australia Great Barrier Reef",
        location: "Queensland, Australia",
        image: "https://images.unsplash.com/photo-1745917784199-e5f331064b6c?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "10-day marine conservation adventure on the world's largest coral reef system with diving and rainforest exploration.",
        category: "beach",
        duration: "10 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 201,
        price: 4099,
        discount: 4899,
        perPerson: true,
        badge: "Conservation",
        tags: ["Scuba Diving", "Marine Biology", "Rainforest", "Eco-Tourism", "Wildlife"],
        inclusions: ["Island Resort", "Diving Equipment", "Marine Biologist Guide", "Rainforest Tour", "All Meals"],
        highlights: ["Outer Reef Helicopter Tour", "Night Diving", "Whitehaven Beach", "Daintree Exploration", "Indigenous Culture"]
    },
    {
        id: 7,
        title: "Hawaii Volcanic Beaches",
        location: "Big Island, Hawaii, USA",
        image: "https://plus.unsplash.com/premium_photo-1754341314118-af447ab40b7a?q=80&w=1375&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "11-day exploration of Hawaii's volcanic landscapes with black sand beaches and Polynesian cultural experiences.",
        category: "beach",
        duration: "11 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 234,
        price: 3399,
        discount: 4099,
        perPerson: true,
        badge: "Volcanic",
        tags: ["Volcano", "Black Sand", "Polynesian", "Hiking", "Culture"],
        inclusions: ["Beachfront Condos", "Rental Car", "National Park Pass", "Cultural Activities", "Guide"],
        highlights: ["Kilauea Volcano", "Punalu'u Beach", "Hawaiian Luau", "Mauna Kea Stargazing", "Waterfalls"]
    },
    {
        id: 8,
        title: "Mexico Riviera Maya All-Inclusive",
        location: "Riviera Maya, Mexico",
        image: "https://images.unsplash.com/photo-1581442297526-ba11d408ac91?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "8-day luxury experience combining beach relaxation with ancient Mayan culture and cenote swimming.",
        category: "beach",
        duration: "8 Days",
        groupSize: "2-4 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 312,
        price: 2199,
        discount: 2699,
        perPerson: true,
        badge: "Cultural",
        tags: ["All-Inclusive", "Mayan Ruins", "Cenotes", "Mexican Cuisine", "Beach"],
        inclusions: ["5-Star Resort", "All Meals & Drinks", "Chichen Itza Tour", "Cenote Swimming", "Private Transport"],
        highlights: ["Chichen Itza", "Tulum Ruins", "Cenote Diving", "Temazcal Ceremony", "Mexican Fiesta"]
    },
    {
        id: 9,
        title: "Portugal Algarve Coast",
        location: "Algarve, Portugal",
        image: "https://images.pexels.com/photos/34993098/pexels-photo-34993098.jpeg",
        description: "7-day discovery of Portugal's stunning coastline with dramatic cliffs, sea caves, and fresh seafood.",
        category: "beach",
        duration: "7 Days",
        groupSize: "2-4 People",
        difficulty: "Easy",
        rating: 4.7,
        reviews: 278,
        price: 1899,
        discount: 2399,
        perPerson: true,
        badge: "Coastal",
        tags: ["Cliffs", "Sea Caves", "Seafood", "Wine", "Scenic"],
        inclusions: ["Coastal Hotel", "Daily Breakfast", "Sea Cave Boat Tour", "Wine Tasting", "Local Guide"],
        highlights: ["Benagil Cave", "Ponta da Piedade", "Seafood Market", "Port Wine", "Coastal Hiking"]
    },
    {
        id: 10,
        title: "Vietnam Central Coast Heritage",
        location: "Hoi An, Vietnam",
        image: "https://images.pexels.com/photos/18810848/pexels-photo-18810848.jpeg",
        description: "9-day cultural beach experience exploring Vietnam's central coast UNESCO sites and ancient towns.",
        category: "beach",
        duration: "9 Days",
        groupSize: "2-4 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 189,
        price: 1799,
        discount: 2299,
        perPerson: true,
        badge: "Heritage",
        tags: ["UNESCO", "Ancient Town", "Beach", "Vietnamese Food", "Culture"],
        inclusions: ["Beachfront Resort", "Daily Breakfast", "Ancient Town Tour", "Cooking Class", "Transfers"],
        highlights: ["Hoi An Town", "My Son Sanctuary", "Cooking Class", "Golden Bridge", "Lantern Making"]
    },

    // ==================== MOUNTAIN ADVENTURES (10) ====================
    {
        id: 11,
        title: "Swiss Alps Grand Tour",
        location: "Swiss Alps, Switzerland",
        image: "https://alpsandautobahns.com/wp-content/uploads/2018/09/bigstock-216498136-SC.jpg",
        description: "15-day comprehensive Swiss Alps experience featuring mountain railways, alpine hiking, and Swiss culture.",
        category: "mountain",
        duration: "15 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 312,
        price: 4599,
        discount: 5399,
        perPerson: true,
        badge: "Premium",
        tags: ["Alps", "Hiking", "Mountain Railways", "Swiss Cheese", "Photography"],
        inclusions: ["Mountain Huts", "All Meals", "Train Tickets", "Mountain Guide", "Equipment"],
        highlights: ["Jungfraujoch Railway", "Via Ferrata Climbing", "Swiss Fondue", "Glacier Express", "Wildflower Photography"]
    },
    {
        id: 12,
        title: "Nepal Everest Base Camp Trek",
        location: "Khumbu Region, Nepal",
        image: "https://explorerspassage.com/wp-content/uploads/2021/12/everest-base-camp-trek-1-scaled-1.jpg",
        description: "18-day legendary trek to Everest Base Camp through Sherpa villages and Himalayan landscapes.",
        category: "mountain",
        duration: "18 Days",
        groupSize: "8-16 People",
        difficulty: "Challenging",
        rating: 4.9,
        reviews: 356,
        price: 2999,
        discount: 3699,
        perPerson: true,
        badge: "Extreme",
        tags: ["Everest", "Trekking", "Sherpa Culture", "Buddhism", "Adventure"],
        inclusions: ["Teahouse Accommodation", "All Meals", "Sherpa Guide", "Porter Service", "Park Permits"],
        highlights: ["Kala Patthar Sunrise", "Tengboche Monastery", "Namche Bazaar", "Himalayan Rescue Talk", "Sherpa Home Stay"]
    },
    {
        id: 13,
        title: "Canadian Rockies Wildlife Safari",
        location: "Banff National Park, Canada",
        image: "https://www.discovercanadatours.com/wp-content/uploads/2025/04/%C2%A9DCT-Wildlife-RockyMountains-3.jpg",
        description: "14-day wilderness adventure in the Canadian Rockies featuring wildlife viewing and glacier exploration.",
        category: "mountain",
        duration: "14 Days",
        groupSize: "4-10 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 289,
        price: 3899,
        discount: 4699,
        perPerson: true,
        badge: "Wildlife",
        tags: ["Grizzly Bears", "Glaciers", "Kayaking", "Wildlife Photography", "Nature"],
        inclusions: ["Wilderness Lodge", "Most Meals", "Wildlife Guide", "Park Passes", "Kayaking Equipment"],
        highlights: ["Grizzly Bear Viewing", "Icefields Parkway", "Lake Louise Canoe", "Columbia Icefield", "Northern Lights"]
    },
    {
        id: 14,
        title: "New Zealand Southern Alps",
        location: "Southern Alps, New Zealand",
        image: "https://www.campervannewzealand.co.nz/assets/img/blog/522.png",
        description: "16-day adrenaline journey through New Zealand's South Island featuring glacier hiking and adventure sports.",
        category: "mountain",
        duration: "16 Days",
        groupSize: "4-12 People",
        difficulty: "Active",
        rating: 4.8,
        reviews: 267,
        price: 4299,
        discount: 5099,
        perPerson: true,
        badge: "Adventure",
        tags: ["Glaciers", "Bungee Jumping", "Hiking", "Extreme Sports", "Nature"],
        inclusions: ["Adventure Lodge", "Most Meals", "Activity Package", "Rental Vehicle", "Park Passes"],
        highlights: ["Franz Josef Heli-Hike", "Queenstown Bungee", "Milford Sound Cruise", "Lord of the Rings Tour", "Hot Springs"]
    },
    {
        id: 15,
        title: "Japanese Alps Cultural Trek",
        location: "Japanese Alps, Japan",
        image: "https://www.muchbetteradventures.com/magazine/content/images/2021/03/Best-Hikes-in-Japan-Alps.jpg",
        description: "12-day combination of mountain hiking and cultural immersion through Japan's Northern Alps.",
        category: "mountain",
        duration: "12 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 201,
        price: 3699,
        discount: 4399,
        perPerson: true,
        badge: "Cultural",
        tags: ["Hot Springs", "Temples", "Ryokan", "Japanese Culture", "Hiking"],
        inclusions: ["Ryokan Stays", "Most Meals", "Rail Pass", "English Guide", "Onsen Pass"],
        highlights: ["Kamikochi Valley", "Tea Ceremony", "Shirakawa-go Village", "Cooking Masterclass", "Matsumoto Castle"]
    },
    {
        id: 16,
        title: "Peruvian Andes Expedition",
        location: "Andes Mountains, Peru",
        image: "https://images.pexels.com/photos/15262555/pexels-photo-15262555.jpeg?cs=srgb&dl=pexels-jose-luis-qe-431225536-15262555.jpg&fm=jpg",
        description: "17-day high-altitude adventure exploring the Peruvian Andes and Inca Trail to Machu Picchu.",
        category: "mountain",
        duration: "17 Days",
        groupSize: "6-14 People",
        difficulty: "Challenging",
        rating: 4.8,
        reviews: 234,
        price: 3399,
        discount: 4099,
        perPerson: true,
        badge: "Historical",
        tags: ["Inca Trail", "High Altitude", "Indigenous Culture", "Archaeology", "Andes"],
        inclusions: ["Mountain Lodge", "All Meals", "Expert Guides", "Machu Picchu Entrance", "Lake Titicaca Stay"],
        highlights: ["Machu Picchu Sunrise", "Rainbow Mountain", "Uros Islands", "Sacred Valley Market", "Textile Workshop"]
    },
    {
        id: 17,
        title: "Colorado Rocky Mountains",
        location: "Rocky Mountain National Park, USA",
        image: "https://cascademountaintech.com/cdn/shop/articles/Skeeze---Pixabay_4cb24ccb-8321-4afa-b0e9-0f7fef62b8fc.jpg?v=1652703838",
        description: "10-day adventure in Colorado's Rocky Mountains featuring alpine hiking and wildlife viewing.",
        category: "mountain",
        duration: "10 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 189,
        price: 2499,
        discount: 3099,
        perPerson: true,
        badge: "National Park",
        tags: ["Alpine Hiking", "Wildlife", "Scenic Drives", "Nature Photography", "USA"],
        inclusions: ["Mountain Lodge", "Most Meals", "Park Pass", "Hiking Guide", "Transportation"],
        highlights: ["Trail Ridge Road", "Elk Viewing", "Alpine Lake Hiking", "Estes Park", "Photography Workshop"]
    },
    {
        id: 18,
        title: "Patagonia Torres del Paine Trek",
        location: "Torres del Paine, Chile",
        image: "https://www.travelandleisure.com/thmb/z5NsMfX_yf1B3Yajyrt1Koeq0tk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ice-capped-mountains-patagonia-chile-TORRESTREK0318-44fa05d486f54fa98ffeac7853dd3369.jpg",
        description: "14-day epic trek through Chile's Torres del Paine National Park with dramatic landscapes and glacial lakes.",
        category: "mountain",
        duration: "14 Days",
        groupSize: "6-12 People",
        difficulty: "Challenging",
        rating: 4.9,
        reviews: 201,
        price: 3799,
        discount: 4599,
        perPerson: true,
        badge: "Wilderness",
        tags: ["Patagonia", "Wilderness Trekking", "Glaciers", "Remote", "Adventure"],
        inclusions: ["Refugio Accommodation", "All Meals", "Park Permits", "Bilingual Guide", "Transportation"],
        highlights: ["Torres Base View", "Grey Glacier Boat", "French Valley Hike", "Wildlife Viewing", "Gaucho Culture"]
    },
    {
        id: 19,
        title: "Himalayan Ladakh Trek",
        location: "Ladakh, India",
        image: "https://www.easeindiatrip.com/blog/wp-content/uploads/2025/05/Ladakh-Stok-Kangri-Trek-02.jpg",
        description: "13-day high-altitude trek through India's Ladakh region with Buddhist culture and Himalayan landscapes.",
        category: "mountain",
        duration: "13 Days",
        groupSize: "4-10 People",
        difficulty: "Challenging",
        rating: 4.7,
        reviews: 156,
        price: 2299,
        discount: 2899,
        perPerson: true,
        badge: "Buddhist",
        tags: ["Himalayas", "Buddhist Culture", "High Altitude", "Remote Villages", "Trekking"],
        inclusions: ["Camping Accommodation", "All Meals", "Permits", "Local Guide", "Porter Support"],
        highlights: ["Leh Palace", "Monastery Stays", "Mountain Passes", "Ladakhi Village", "Buddhist Ceremony"]
    },
    {
        id: 20,
        title: "Scottish Highlands Exploration",
        location: "Scottish Highlands, Scotland",
        image: "https://i.natgeofe.com/n/0bb90483-5c40-44bc-be48-bf0ddf5d82f8/SPI-1033261.jpg",
        description: "10-day journey through Scotland's dramatic Highlands featuring castle visits and whisky tasting.",
        category: "mountain",
        duration: "10 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 189,
        price: 2699,
        discount: 3399,
        perPerson: true,
        badge: "Historic",
        tags: ["Castles", "Whisky", "Hiking", "History", "Scotland"],
        inclusions: ["Highland Inn", "Most Meals", "Castle Entries", "Whisky Distillery Tour", "Guide"],
        highlights: ["Edinburgh Castle", "Isle of Skye", "Scotch Whisky", "Loch Ness", "Highland Games"]
    },

   

    // ==================== CITY BREAKS (10) ====================
    {
        id: 21,
        title: "Paris Art & Romance Experience",
        location: "Paris, France",
        image: "https://www.wanderingsunsets.com/wp-content/uploads/2020/10/Romantic-Paris-Weekend-Featured-Image.jpg",
        description: "6-day immersive Parisian experience combining world-class art, romantic landmarks, and gourmet cuisine.",
        category: "city",
        duration: "6 Days",
        groupSize: "2 People",
        difficulty: "Easy",
        rating: 4.9,
        reviews: 423,
        price: 2399,
        discount: 2999,
        perPerson: true,
        badge: "Romantic",
        tags: ["Art", "Romance", "Gourmet", "Architecture", "History"],
        inclusions: ["Boutique Hotel", "Museum Pass", "Private Guide", "Food Tour", "Seine River Cruise"],
        highlights: ["Private Louvre Tour", "Eiffel Tower", "Montmartre Visit", "Champagne Tasting", "Versailles Palace"]
    },
    {
        id: 22,
        title: "Tokyo Modern & Traditional",
        location: "Tokyo, Japan",
        image: "https://hashtaglegend.com/wp-content/uploads/2025/10/431764564-1024x683.jpg",
        description: "8-day exploration of Tokyo's dual personality featuring ancient temples and futuristic technology.",
        category: "city",
        duration: "8 Days",
        groupSize: "2-4 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 345,
        price: 2799,
        discount: 3499,
        perPerson: true,
        badge: "Cultural",
        tags: ["Technology", "Tradition", "Food", "Shopping", "Anime"],
        inclusions: ["Luxury Ryokan & Hotel", "Rail Pass", "Sumo Practice", "Market Tour", "Robot Restaurant"],
        highlights: ["TeamLab Museum", "Geisha Performance", "Shibuya Crossing", "Anime Shopping", "Mount Fuji Trip"]
    },
    {
        id: 23,
        title: "New York City Unlimited Pass",
        location: "New York City, USA",
        image: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt143cf9f3ca5a3a62/65610a0ed28c5a5f993deafe/BCC-2022-NYC-30THINGS-HEADER-e1649786857821-1-1536x1056.webp?format=webp&quality=60&width=1440",
        description: "7-day all-access NYC experience featuring Broadway tickets and culinary adventures.",
        category: "city",
        duration: "7 Days",
        groupSize: "2-4 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 378,
        price: 2599,
        discount: 3299,
        perPerson: true,
        badge: "Premium",
        tags: ["Broadway", "Shopping", "Museums", "Food", "Architecture"],
        inclusions: ["Times Square Hotel", "CityPASS", "Broadway Tickets", "Food Tour", "Statue of Liberty"],
        highlights: ["Metropolitan Museum", "Central Park", "Brooklyn Bridge", "TV Show Ticket", "Gospel Service"]
    },
    {
        id: 24,
        title: "Barcelona Gaudí & Mediterranean",
        location: "Barcelona, Spain",
        image: "https://cdn.britannica.com/15/194815-050-08B5E7D1/Nativity-facade-Sagrada-Familia-cathedral-Barcelona-Spain.jpg",
        description: "5-day Barcelona getaway with architectural wonders, vibrant markets, and seaside relaxation.",
        category: "city",
        duration: "5 Days",
        groupSize: "2-6 People",
        difficulty: "Easy",
        rating: 4.7,
        reviews: 291,
        price: 1899,
        discount: 2299,
        perPerson: true,
        badge: "Artistic",
        tags: ["Architecture", "Food", "Beach", "Culture", "Photography"],
        inclusions: ["Gothic Quarter Hotel", "Sagrada Família", "Tapas Tasting", "Park Güell Visit", "Guided Tours"],
        highlights: ["Gaudí Masterpieces", "Barceloneta Sunset", "Montjuïc Cable Car", "La Boqueria Market"]
    },
    {
        id: 25,
        title: "Dubai Luxury Experience",
        location: "Dubai, UAE",
        image: "https://thebillionaireconcierge.com/wp-content/uploads/2019/09/header-city-beach14-1.jpg",
        description: "Experience futuristic Dubai through world-class malls, desert adventures, and sky-high dining.",
        category: "city",
        duration: "6 Days",
        groupSize: "2-4 People",
        difficulty: "Easy",
        rating: 4.9,
        reviews: 402,
        price: 2899,
        discount: 3399,
        perPerson: true,
        badge: "Luxury",
        tags: ["Luxury", "Shopping", "Desert", "Architecture", "Modern"],
        inclusions: ["Marina Hotel", "Burj Khalifa Entry", "Desert Safari", "Mall Access", "Transportation"],
        highlights: ["Helicopter Ride", "Desert Sunset", "Palm Jumeirah", "Dubai Fountain"]
    },
    {
        id: 26,
        title: "London Heritage Tour",
        location: "London, UK",
        image: "https://dutchgirlinlondon.com/wp-content/uploads/2020/05/unesco-world-heritages-sites-in-london-4.jpg",
        description: "Discover London's blend of tradition and modernity with monarchy landmarks and West End shows.",
        category: "city",
        duration: "6 Days",
        groupSize: "2-6 People",
        difficulty: "Easy",
        rating: 4.7,
        reviews: 357,
        price: 2199,
        discount: 2699,
        perPerson: true,
        badge: "Historical",
        tags: ["History", "Museums", "Theatre", "Food", "Architecture"],
        inclusions: ["Central Hotel", "West End Show", "London Pass", "Thames Cruise", "Guided Tours"],
        highlights: ["Tower of London", "Buckingham Palace", "British Museum", "London Eye", "Shakespeare Globe"]
    },
    {
        id: 27,
        title: "Rome Ancient Wonders",
        location: "Rome, Italy",
        image: "https://plus.unsplash.com/premium_photo-1661963952208-2db3512ef3de?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YW5jaWVudCUyMHJvbWV8ZW58MHx8MHx8fDA%3D",
        description: "Walk through thousands of years of history exploring Rome's iconic ruins and Vatican treasures.",
        category: "city",
        duration: "5 Days",
        groupSize: "2-6 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 389,
        price: 1999,
        discount: 2499,
        perPerson: true,
        badge: "Historical",
        tags: ["History", "Food", "Religion", "Art", "Archaeology"],
        inclusions: ["Historic Center Hotel", "Vatican Skip-the-Line", "Colosseum Tour", "Gelato Workshop", "Transport"],
        highlights: ["Sistine Chapel", "Trastevere Food Walk", "Roman Forum", "Trevi Fountain", "Pantheon"]
    },
    {
        id: 28,
        title: "Sydney Harbour Adventure",
        location: "Sydney, Australia",
        image: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3lkbmV5JTIwaGFyYm91cnxlbnwwfHwwfHx8MA%3D%3D",
        description: "Enjoy vibrant city life, coastal walks, and iconic landmarks with this Sydney city escape.",
        category: "city",
        duration: "7 Days",
        groupSize: "2-6 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 312,
        price: 2999,
        discount: 3599,
        perPerson: true,
        badge: "Adventure",
        tags: ["Beach", "Adventure", "Food", "Culture", "Harbour"],
        inclusions: ["Harbourfront Hotel", "Opera House Tour", "Coastal Walk Guide", "Dinner Cruise", "Transport"],
        highlights: ["Sydney BridgeClimb", "Taronga Zoo", "Manly Beach", "Bondi Beach", "The Rocks"]
    },
    {
        id: 29,
        title: "Singapore Urban Nature",
        location: "Singapore",
        image: "https://png.pngtree.com/background/20230614/original/pngtree-gardens-by-the-bay-with-blue-sky-at-singapore-photo-picture-image_3463703.jpg",
        description: "A spectacular blend of ultramodern architecture, tropical gardens, and cultural districts.",
        category: "city",
        duration: "5 Days",
        groupSize: "2-4 People",
        difficulty: "Easy",
        rating: 4.9,
        reviews: 410,
        price: 2499,
        discount: 2999,
        perPerson: true,
        badge: "Futuristic",
        tags: ["Technology", "Food", "Gardens", "Culture", "Modern"],
        inclusions: ["Marina Bay Hotel", "Gardens by the Bay", "Night Safari", "Food Tour", "Transport"],
        highlights: ["Supertree Grove", "Marina Bay SkyPark", "Sentosa Island", "Chinatown", "Little India"]
    },
    {
        id: 30,
        title: "Istanbul Two-Continents",
        location: "Istanbul, Türkiye",
        image: "https://www.zoomlite.com.au/cdn/shop/articles/istanbul-banner.webp?v=1666831060",
        description: "Explore the magical meeting point of Europe and Asia through grand mosques and spice markets.",
        category: "city",
        duration: "6 Days",
        groupSize: "2-6 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 327,
        price: 2099,
        discount: 2599,
        perPerson: true,
        badge: "Cultural",
        tags: ["History", "Religion", "Food", "Markets", "Architecture"],
        inclusions: ["Sultanahmet Hotel", "Hagia Sophia Tour", "Bosphorus Cruise", "Grand Bazaar", "Guide"],
        highlights: ["Blue Mosque", "Topkapi Palace", "Spice Market", "Galata Tower", "Turkish Bath"]
    },

    // ==================== CULTURAL TOURS (10) ====================
    {
        id: 31,
        title: "Egypt Ancient Civilization",
        location: "Cairo, Egypt",
        image: "https://dm0qx8t0i9gc9.cloudfront.net/thumbnails/video/ZyvjCNQ/timelapse-of-the-great-pyramids-in-giza-valley-cairo-egypt-4k-1_soceljaw_thumbnail-1080_09.png",
        description: "12-day journey through 5,000 years of Egyptian history from pyramids to Nile temples.",
        category: "cultural",
        duration: "12 Days",
        groupSize: "8-16 People",
        difficulty: "Moderate",
        rating: 4.9,
        reviews: 412,
        price: 3399,
        discount: 4199,
        perPerson: true,
        badge: "Historical",
        tags: ["Pyramids", "Nile River", "Archaeology", "Ancient History", "Pharaohs"],
        inclusions: ["Nile Cruise", "All Meals", "Egyptologist Guide", "Entrance Fees", "Domestic Flights"],
        highlights: ["Great Pyramid", "Valley of the Kings", "Nile Felucca", "Abu Simbel", "Nubian Village"]
    },
    {
        id: 32,
        title: "India Golden Triangle",
        location: "Delhi, India",
        image: "https://www.laurewanders.com/wp-content/uploads/2023/01/Golden-Triangle-Itinerary-India-11.jpg",
        description: "A spectacular journey through India's Golden Triangle exploring Mughal history and royal palaces.",
        category: "cultural",
        duration: "10 Days",
        groupSize: "6-14 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 389,
        price: 2599,
        discount: 3199,
        perPerson: true,
        badge: "Cultural",
        tags: ["Palaces", "Temples", "Markets", "Food", "Heritage"],
        inclusions: ["Heritage Hotels", "Taj Mahal Visit", "Folk Show", "All Transfers", "Guide"],
        highlights: ["Amber Fort", "Old Delhi Tour", "Agra Fort", "Jaipur Pink City", "Taj Mahal Sunrise"]
    },
    {
        id: 33,
        title: "Japan Temples Trail",
        location: "Kyoto, Japan",
        image: "https://japaninsides.com/wp-content/uploads/2024/02/Fushimi-Inari-Taisha-Shrine-1024x537.webp",
        description: "Experience Japan's spiritual heart through ancient temples, Zen gardens, and tea culture.",
        category: "cultural",
        duration: "9 Days",
        groupSize: "6-12 People",
        difficulty: "Easy",
        rating: 4.9,
        reviews: 421,
        price: 2999,
        discount: 3499,
        perPerson: true,
        badge: "Spiritual",
        tags: ["Shrines", "Tea Ceremony", "Gardens", "Tradition", "UNESCO"],
        inclusions: ["Ryokan Stay", "Tea Ceremony", "JR Pass", "Entrance Fees", "Guide"],
        highlights: ["Fushimi Inari", "Todai-ji Buddha", "Miyajima Torii", "Geisha District", "Bamboo Forest"]
    },
    {
        id: 34,
        title: "Peru Inca Empire",
        location: "Cusco, Peru",
        image: "https://i.natgeofe.com/k/c69e6e4e-bd6b-4909-833d-55492fdb7c3e/Machu-Picchu_Inca_KIDS_0323.jpg",
        description: "Journey through Andean culture and the legacy of the Inca civilization with Machu Picchu visit.",
        category: "cultural",
        duration: "8 Days",
        groupSize: "8-14 People",
        difficulty: "Moderate",
        rating: 4.9,
        reviews: 367,
        price: 2799,
        discount: 3299,
        perPerson: true,
        badge: "Heritage",
        tags: ["Inca", "UNESCO", "Mountains", "History", "Archaeology"],
        inclusions: ["Machu Picchu Train", "Andean Guide", "Hotel Stays", "Cultural Workshops", "Meals"],
        highlights: ["Machu Picchu", "Pisac Market", "Sacsayhuamán", "Sacred Valley", "Ollantaytambo"]
    },
    {
        id: 35,
        title: "Turkey Ottoman Wonders",
        location: "Istanbul, Türkiye",
        image: "https://www.shoreexcursionsgroup.com/img/tour/EUISKMANBYOWZHD-2.jpg",
        description: "Dive into centuries of empires through mosques, palaces, and Cappadocia's landscapes.",
        category: "cultural",
        duration: "9 Days",
        groupSize: "8-16 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 354,
        price: 2499,
        discount: 2999,
        perPerson: true,
        badge: "Historical",
        tags: ["Mosques", "Palaces", "Underground Cities", "Cuisine", "Heritage"],
        inclusions: ["Domestic Flights", "Guided Tours", "Boutique Hotels", "Entrance Fees", "Transport"],
        highlights: ["Hagia Sophia", "Topkapi Palace", "Goreme Museum", "Cappadocia", "Ephesus"]
    },
    {
        id: 36,
        title: "Morocco Imperial Cities",
        location: "Marrakech, Morocco",
        image: "https://www.visitmorocco.com/sites/default/files/styles/thumbnail_events_slider/public/thumbnails/image/Meknes-Imperial-City%20%281%29.jpg?itok=AqqvvgDp",
        description: "Colorful souks, ancient kasbahs, and dramatic desert landscapes through Morocco's imperial cities.",
        category: "cultural",
        duration: "10 Days",
        groupSize: "6-12 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 298,
        price: 2299,
        discount: 2899,
        perPerson: true,
        badge: "Exotic",
        tags: ["Souks", "Kasbahs", "Desert", "Spices", "Heritage"],
        inclusions: ["Riad Stays", "Camel Ride", "Local Guides", "All Meals", "Transport"],
        highlights: ["Sahara Desert", "Fes Medina", "Majorelle Garden", "Atlas Mountains", "Chefchaouen"]
    },
    {
        id: 37,
        title: "Italy Renaissance Art Museums",
        location: "Florence, Italy",
        image: "https://cdn-imgix.headout.com/media/images/85fd8cba0784cd073786aaad66eb6a8e-Vatican-Museums-hero.jpg?fm=pjpg&auto=compress&w=1200&crop=faces&fit=min",
        description: "Celebrate the birthplace of the Renaissance with world-class art and Tuscan cuisine.",
        category: "cultural",
        duration: "8 Days",
        groupSize: "6-12 People",
        difficulty: "Easy",
        rating: 4.9,
        reviews: 411,
        price: 2599,
        discount: 3099,
        perPerson: true,
        badge: "Artistic",
        tags: ["Art", "Food", "Wine", "History", "Renaissance"],
        inclusions: ["Museum Passes", "Wine Tastings", "Cooking Class", "Hotel Stays", "Transport"],
        highlights: ["Uffizi Gallery", "Leaning Tower", "Chianti Vineyards", "Florence Cathedral", "David Statue"]
    },
    {
        id: 38,
        title: "Greece Mythology Tour",
        location: "Athens, Greece",
        image: "https://cms.througheternity.com/upload/CONF83/20230913/Parthenon_Front.jpg",
        description: "Walk in the footsteps of Greek gods while exploring ancient ruins and Mediterranean cuisine.",
        category: "cultural",
        duration: "9 Days",
        groupSize: "6-14 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 347,
        price: 2699,
        discount: 3299,
        perPerson: true,
        badge: "Mythology",
        tags: ["Ancient Greece", "Islands", "Food", "Ruins", "Sunsets"],
        inclusions: ["Ferry Tickets", "Hotel Stays", "Acropolis Entry", "Island Tours", "Meals"],
        highlights: ["Acropolis Museum", "Knossos Palace", "Santorini Sunset", "Heraklion", "Delphi"]
    },
    {
        id: 39,
        title: "China Dynasties Tour",
        location: "Beijing, China",
        image: "https://cdn.britannica.com/54/122154-050-4DA0F697/Great-Wall-of-China.jpg",
        description: "A cultural journey across China's imperial past, including the Great Wall and Terracotta Warriors.",
        category: "cultural",
        duration: "11 Days",
        groupSize: "10-20 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 391,
        price: 2999,
        discount: 3599,
        perPerson: true,
        badge: "Historical",
        tags: ["Dynasties", "Great Wall", "Warriors", "Culture", "Cuisine"],
        inclusions: ["High-Speed Trains", "Local Guides", "All Meals", "Hotel Stays", "Entrance Fees"],
        highlights: ["Great Wall", "Forbidden City", "Terracotta Army", "Yu Garden", "Summer Palace"]
    },
    {
        id: 40,
        title: "Spain Flamenco Heritage",
        location: "Seville, Spain",
        image: "https://www.connollycove.com/wp-content/uploads/2024/06/Flamenco-Tradition.webp",
        description: "Explore Spain's cultural heritage through Moorish palaces, flamenco rhythms, and famous museums.",
        category: "cultural",
        duration: "9 Days",
        groupSize: "6-14 People",
        difficulty: "Easy",
        rating: 4.7,
        reviews: 288,
        price: 2399,
        discount: 2899,
        perPerson: true,
        badge: "Cultural",
        tags: ["Flamenco", "Palaces", "Art", "Cuisine", "Heritage"],
        inclusions: ["Train Passes", "Hotel Stays", "Flamenco Show", "Alhambra Entry", "Guided Tours"],
        highlights: ["Prado Museum", "Seville Cathedral", "Alhambra Palace", "Tapas Experience", "Gaudi Park"]
    },

    // ==================== LUXURY ESCAPES (10) ====================
    {
        id: 41,
        title: "Dubai 7-Star Experience",
        location: "Dubai, UAE",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
        description: "Indulge in Dubai's most extravagant moments with 7-star hospitality and desert luxury.",
        category: "luxury",
        duration: "8 Days",
        groupSize: "2 People",
        difficulty: "Relaxing",
        rating: 4.9,
        reviews: 312,
        price: 6499,
        discount: 7999,
        perPerson: true,
        badge: "VIP",
        tags: ["7-Star", "Desert", "Luxury Shopping", "Modern Architecture", "Exclusive"],
        inclusions: ["Burj Al Arab Suite", "Butler Service", "Private Yacht", "Desert Camp", "Shopping Assistant"],
        highlights: ["Helicopter Tour", "Burj Khalifa Access", "Private Desert Dinner", "VIP Mall", "Yacht Cruise"]
    },
    {
        id: 42,
        title: "Maldives Overwater Villa",
        location: "Malé, Maldives",
        image: "https://soneva-offload-media-library.storage.googleapis.com/wp-content/uploads/2025/04/03182313/Soneva-Jani-Aerial-1600x900.jpg",
        description: "A serene luxury escape featuring crystal lagoons, overwater villas, and gourmet dining.",
        category: "luxury",
        duration: "7 Days",
        groupSize: "2 People",
        difficulty: "Relaxing",
        rating: 5.0,
        reviews: 287,
        price: 7299,
        discount: 8999,
        perPerson: true,
        badge: "Honeymoon",
        tags: ["Overwater Villa", "Spa", "Fine Dining", "Private Beach", "Romantic"],
        inclusions: ["Seaplane Transfers", "Overwater Villa", "Sunset Dinner", "Daily Spa", "Snorkeling Tour"],
        highlights: ["Underwater Restaurant", "Sandbank Picnic", "Couple's Spa", "Dolphin Cruise", "Private Pool"]
    },
    {
        id: 43,
        title: "Santorini Cliffside Retreat",
        location: "Oia, Santorini, Greece",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
        description: "A dreamy cliffside experience with caldera views, infinity pools, and sunset cruises.",
        category: "luxury",
        duration: "6 Days",
        groupSize: "2 People",
        difficulty: "Relaxing",
        rating: 4.9,
        reviews: 255,
        price: 5299,
        discount: 6499,
        perPerson: true,
        badge: "Romantic",
        tags: ["Sunsets", "Infinity Pool", "Wine", "Mediterranean", "Luxury Villas"],
        inclusions: ["Cliffside Suite", "Sunset Sailing", "Wine Tasting", "Private Chauffeur", "Breakfast"],
        highlights: ["Oia Sunset Dinner", "Caldera Cruise", "Hot Springs", "Photoshoot", "Private Chef"]
    },
    {
        id: 44,
        title: "Swiss Alps Luxury Chalet",
        location: "Zermatt, Switzerland",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
        description: "A snowy alpine escape with luxury chalets, helicopter flights, and Michelin dining.",
        category: "luxury",
        duration: "7 Days",
        groupSize: "2-4 People",
        difficulty: "Moderate",
        rating: 4.9,
        reviews: 214,
        price: 6799,
        discount: 8299,
        perPerson: true,
        badge: "Premium",
        tags: ["Chalets", "Ski", "Mountains", "Snow", "Fine Dining"],
        inclusions: ["Private Chalet", "Ski Pass", "Helicopter Tour", "Private Chef", "All Meals"],
        highlights: ["Matterhorn Flight", "Luxury Spa", "Glacier Palace", "Ski-In Access", "Fondue Evening"]
    },
    {
        id: 45,
        title: "New York Penthouse Getaway",
        location: "New York City, USA",
        image: "https://images.squarespace-cdn.com/content/v1/5266b2bde4b08e763cc132d2/1533743256691-3OWICFTY3UQOM8DW1JBP/3492322.jpg",
        description: "Live above the skyline in a Manhattan penthouse with VIP entertainment and fine dining.",
        category: "luxury",
        duration: "6 Days",
        groupSize: "2 People",
        difficulty: "Relaxing",
        rating: 4.8,
        reviews: 243,
        price: 5499,
        discount: 6999,
        perPerson: true,
        badge: "VIP",
        tags: ["Penthouse", "Broadway", "Shopping", "Dining", "City Luxury"],
        inclusions: ["Penthouse Suite", "Private Driver", "VIP Broadway", "Helicopter Tour", "Dining Credits"],
        highlights: ["NYC Helicopter Tour", "Broadway Backstage", "Fifth Avenue Shopping", "Central Park", "Fine Dining"]
    },
    {
        id: 46,
        title: "Paris Palace Romance",
        location: "Paris, France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
        description: "A romantic Parisian escape combining palace hotels, private art tours, and world-class dining.",
        category: "luxury",
        duration: "6 Days",
        groupSize: "2 People",
        difficulty: "Relaxing",
        rating: 5.0,
        reviews: 394,
        price: 6299,
        discount: 7699,
        perPerson: true,
        badge: "Romantic",
        tags: ["Palace Hotels", "Fine Dining", "Art", "Fashion", "Romance"],
        inclusions: ["Palace Hotel Suite", "Private Louvre Tour", "Seine Dinner Cruise", "Chauffeur", "Michelin Dinner"],
        highlights: ["Eiffel Tower Champagne", "Louvre After-Hours", "Versailles Private", "Fashion Shopping", "Perfume Making"]
    },
    {
        id: 47,
        title: "Bali Luxury Wellness",
        location: "Ubud, Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
        description: "A serene wellness retreat surrounded by jungle scenery, healing rituals, and spa therapies.",
        category: "luxury",
        duration: "8 Days",
        groupSize: "2-4 People",
        difficulty: "Relaxing",
        rating: 4.9,
        reviews: 318,
        price: 3499,
        discount: 4199,
        perPerson: true,
        badge: "Wellness",
        tags: ["Spa", "Jungle", "Healing", "Yoga", "Nature"],
        inclusions: ["Private Pool Villa", "Spa Pass", "Daily Yoga", "Private Driver", "Wellness Meals"],
        highlights: ["Rice Terraces", "Healing Ceremony", "Monkey Forest", "Volcano Hike", "Balinese Massage"]
    },
    {
        id: 48,
        title: "Singapore Ultra-Modern",
        location: "Singapore",
        image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
        description: "A futuristic luxury stay featuring skyline suites, gourmet dining, and iconic attractions.",
        category: "luxury",
        duration: "5 Days",
        groupSize: "2 People",
        difficulty: "Easy",
        rating: 4.9,
        reviews: 271,
        price: 3199,
        discount: 3899,
        perPerson: true,
        badge: "Modern Luxury",
        tags: ["Skyline", "Fine Dining", "Gardens", "Infinity Pools", "City Lights"],
        inclusions: ["Marina Suite", "Private City Tour", "SkyPark Access", "Gardens Entry", "Dining Credits"],
        highlights: ["Marina Bay Rooftop", "Gardens Light Show", "SuperTree Observatory", "River Cruise", "Hawker Food Tour"]
    },
    {
        id: 49,
        title: "Amalfi Coast Yacht Escape",
        location: "Amalfi Coast, Italy",
        image: "https://www.charterworld.com/images/headers-2/Yacht%20SUERTE%20-%20Amalfi%2C%20Italy.jpg",
        description: "Luxuriate along Italy's iconic coastline with a private yacht, cliffside villas, and gourmet dining.",
        category: "luxury",
        duration: "7 Days",
        groupSize: "2-4 People",
        difficulty: "Relaxing",
        rating: 4.9,
        reviews: 307,
        price: 5699,
        discount: 6999,
        perPerson: true,
        badge: "Exclusive",
        tags: ["Yachts", "Coastline", "Seafood", "Villas", "Mediterranean"],
        inclusions: ["Cliffside Villa", "Private Yacht", "Wine Tastings", "All Meals", "Transfers"],
        highlights: ["Positano Sailing", "Capri Blue Grotto", "Ravello Gardens", "Private Chef", "Limoncello Tasting"]
    },
    {
        id: 50,
        title: "Japan Cherry Blossom Retreat",
        location: "Kyoto & Tokyo, Japan",
        image: "https://www.hotelscombined.com/news/wp-content/uploads/sites/314/2020/01/Cheryy-blossoms-ShutterstockPremier-414483880-featured-image-3.jpg",
        description: "A seasonal luxury journey through Japan's cherry blossom locations with fine dining and ryokans.",
        category: "luxury",
        duration: "8 Days",
        groupSize: "2 People",
        difficulty: "Easy",
        rating: 5.0,
        reviews: 319,
        price: 6299,
        discount: 7799,
        perPerson: true,
        badge: "Seasonal",
        tags: ["Cherry Blossoms", "Ryokan", "Kaiseki", "Temples", "Art"],
        inclusions: ["Luxury Ryokan", "Private Guide", "Tea Ceremony", "Shinkansen", "Fine Dining"],
        highlights: ["Philosopher's Path", "Bamboo Forest", "Tokyo Night Views", "Private Garden", "Geisha Dinner"]
    },
    

    // ==================== ISLAND ADVENTURES (10) ====================
    {
        id: 51,
        title: "Bali Hidden Beaches",
        location: "Bali, Indonesia",
        image: "https://cdn.idetrips.com/wp-content/uploads/2020/12/suluban-beach-bali.jpg",
        description: "A thrilling adventure exploring secluded beaches, jungle temples, and coral reefs in Bali.",
        category: "island",
        duration: "10 Days",
        groupSize: "4-10 People",
        difficulty: "Active",
        rating: 4.8,
        reviews: 291,
        price: 1999,
        discount: 2599,
        perPerson: true,
        badge: "Explorer",
        tags: ["Snorkeling", "Cliffs", "Waterfalls", "Culture", "Beaches"],
        inclusions: ["Hotel & Villa Stays", "Boat Transfers", "Snorkeling Gear", "Island Tours", "Meals"],
        highlights: ["Manta Ray Snorkel", "Ubud Jungle Swing", "Waterfalls", "Cliff Trek", "Rice Terraces"]
    },
    {
        id: 52,
        title: "Hawaii Volcanoes & Ocean",
        location: "Big Island, Hawaii, USA",
        image: "https://s.w-x.co/lava5.jpg",
        description: "Experience Hawaii's fiery landscapes, black-sand beaches, and manta ray night dives.",
        category: "island",
        duration: "9 Days",
        groupSize: "4-12 People",
        difficulty: "Moderate",
        rating: 4.9,
        reviews: 318,
        price: 3299,
        discount: 3899,
        perPerson: true,
        badge: "Adventure",
        tags: ["Volcanoes", "Black Sand", "Snorkeling", "Hiking", "Nature"],
        inclusions: ["Hotel Stays", "National Park Passes", "Boat Tour", "Guides", "Breakfast"],
        highlights: ["Volcanoes National Park", "Manta Ray Night Dive", "Black Sand Beach", "Stargazing", "Waterfalls"]
    },
    {
        id: 53,
        title: "Philippines Island Hopping",
        location: "Palawan, Philippines",
        image: "https://images.secretescapes.io/t/27/ce/27ce9b529974e4638a599a78f638b735?auto=compress%2Cformat&crop=faces%2Cedges%2Ccenter&fit=crop&h=720&rect=0%2C61%2C3992%2C2661&w=1080",
        description: "A tropical adventure through lagoons, limestone cliffs, and remote turquoise waters.",
        category: "island",
        duration: "8 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.9,
        reviews: 334,
        price: 1999,
        discount: 2499,
        perPerson: true,
        badge: "Island Hopping",
        tags: ["Lagoons", "Snorkeling", "Shipwrecks", "Kayaking", "Beaches"],
        inclusions: ["Boat Tours", "Resort Stays", "Meals", "Kayaks", "Snorkel Gear"],
        highlights: ["Big Lagoon Paddle", "Shipwreck Dive", "Twin Lagoon", "Hidden Beach", "Cliff Diving"]
    },
    {
        id: 54,
        title: "Seychelles Granite Islands",
        location: "La Digue, Seychelles",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/98/La_Chauve_Souris_off_Praslin.JPG",
        description: "Discover granite rock formations, giant tortoises, and powder-white beaches in Seychelles.",
        category: "island",
        duration: "9 Days",
        groupSize: "4-10 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 257,
        price: 2899,
        discount: 3599,
        perPerson: true,
        badge: "Eco",
        tags: ["Wildlife", "Beaches", "Kayaking", "Marine Life", "Nature"],
        inclusions: ["Island Ferries", "Eco-Lodges", "Breakfast", "Park Passes", "Guided Tours"],
        highlights: ["Anse Source d'Argent", "Giant Tortoises", "Snorkeling", "Forest Walk", "Bird Watching"]
    },
    {
        id: 55,
        title: "Caribbean Sailing Odyssey",
        location: "British Virgin Islands",
        image: "https://www.cruisemapper.com/images/ships/1862-6403cb2e42c.jpg",
        description: "Sail across turquoise Caribbean waters, exploring coral reefs and hidden bays.",
        category: "island",
        duration: "7 Days",
        groupSize: "4-6 People",
        difficulty: "Moderate",
        rating: 4.9,
        reviews: 276,
        price: 3499,
        discount: 4299,
        perPerson: true,
        badge: "Nautical",
        tags: ["Sailing", "Snorkeling", "Coral Reefs", "Beaches", "Relaxing"],
        inclusions: ["Catamaran Charter", "Captain & Crew", "Meals", "Snorkeling Gear", "Transfers"],
        highlights: ["The Baths", "Snorkeling Caves", "Beach Day", "Sunset Sailing", "Island Hopping"]
    },
    {
        id: 56,
        title: "Greek Islands Explorer",
        location: "Mykonos, Greece",
        image: "https://sofiaadventures.com/wp-content/uploads/2018/05/church-2020258_1920-1024x671.jpg",
        description: "Hike, kayak, and sail through the Cyclades discovering traditional villages and beaches.",
        category: "island",
        duration: "9 Days",
        groupSize: "6-14 People",
        difficulty: "Active",
        rating: 4.8,
        reviews: 303,
        price: 2699,
        discount: 3299,
        perPerson: true,
        badge: "Active",
        tags: ["Kayaking", "Hiking", "Sailing", "Villages", "Beaches"],
        inclusions: ["Ferries", "Hotels", "Kayaks", "Breakfast", "Guided Tours"],
        highlights: ["Santorini Hike", "Naxos Villages", "Sea Caves Kayaking", "Sunset Views", "Greek Islands"]
    },
    {
        id: 57,
        title: "Thailand Island Jungle",
        location: "Koh Tao, Thailand",
        image: "https://cdn.kimkim.com/files/a/images/3e92c27e12d3978ecf252dd5f0fb2a91c45eaa01/original-1e240b5435549fd567988098c5dff8c0.jpg",
        description: "A sun-filled adventure with jungle trekking, coral reef dives, and Thai culture.",
        category: "island",
        duration: "8 Days",
        groupSize: "4-10 People",
        difficulty: "Moderate",
        rating: 4.9,
        reviews: 287,
        price: 1899,
        discount: 2299,
        perPerson: true,
        badge: "Adventure",
        tags: ["Diving", "Beaches", "Jungle", "Thai Culture", "Kayaking"],
        inclusions: ["Boat Transfers", "Hotel Stays", "Diving Gear", "Meals", "Guides"],
        highlights: ["Coral Reefs", "Marine Park Kayaking", "Jungle Hike", "Cooking Lesson", "Island Exploration"]
    },
    {
        id: 58,
        title: "Galápagos Wildlife Explorer",
        location: "Galápagos Islands, Ecuador",
        image: "https://www.pixelstalk.net/wp-content/uploads/2016/08/HD-Wildlife-Wallpaper.jpg",
        description: "Explore the legendary Galápagos, home to giant tortoises and volcanic landscapes.",
        category: "island",
        duration: "8 Days",
        groupSize: "6-12 People",
        difficulty: "Moderate",
        rating: 5.0,
        reviews: 329,
        price: 3999,
        discount: 4699,
        perPerson: true,
        badge: "Wildlife",
        tags: ["Wildlife", "Volcanoes", "Snorkeling", "Nature", "UNESCO"],
        inclusions: ["Island Flights", "Boat Tours", "Park Fees", "Meals", "Guides"],
        highlights: ["Giant Tortoises", "Bartolomé Island", "Sea Lion Snorkeling", "Volcanic Walk", "Bird Watching"]
    },
    {
        id: 59,
        title: "Zanzibar Spice Islands",
        location: "Zanzibar, Tanzania",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH0WAzZ6D5BPunbIg69V83lhHbfs6ZV3SsSQ&s",
        description: "Experience Zanzibar's blend of beaches, spice farms, and Swahili culture.",
        category: "island",
        duration: "7 Days",
        groupSize: "6-14 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 259,
        price: 1699,
        discount: 2199,
        perPerson: true,
        badge: "Cultural",
        tags: ["Culture", "Spices", "Beaches", "History", "Snorkeling"],
        inclusions: ["Beach Resort", "Spice Tour", "Snorkeling Trip", "Meals", "Transfers"],
        highlights: ["Stone Town", "Mnemba Snorkeling", "Spice Plantation", "Giant Tortoises", "Dhow Cruise"]
    },
    {
        id: 60,
        title: "Fiji Traditional Immersion",
        location: "Yasawa Islands, Fiji",
        image: "https://korosunresort.com/wp-content/uploads/2023/10/koro-sun-fijian-dance-ceremony.jpg",
        description: "Experience traditional Fijian culture, pristine beaches, and vibrant coral reefs.",
        category: "island",
        duration: "10 Days",
        groupSize: "4-12 People",
        difficulty: "Easy",
        rating: 4.8,
        reviews: 267,
        price: 2299,
        discount: 2899,
        perPerson: true,
        badge: "Cultural",
        tags: ["Culture", "Beaches", "Snorkeling", "Traditional", "Community"],
        inclusions: ["Island Resort", "Cultural Activities", "Snorkeling Gear", "Meals", "Transfers"],
        highlights: ["Kava Ceremony", "Blue Lagoon Snorkeling", "Village Visit", "Sunset Cruise", "Fijian Feast"]
    },
        // ==================== ADDITIONAL DESTINATIONS (12) ====================
    
    // Beach Holidays (IDs 61-62)
    {
        id: 61,
        title: "Brazilian Copacabana Beach Experience",
        location: "Rio de Janeiro, Brazil",
        image: "https://voyeglobal.com/wp-content/uploads/2025/02/thumbnail-23.jpg",
        description: "8-day vibrant beach holiday in Rio de Janeiro, experiencing the famous Copacabana and Ipanema beaches with samba nights and Brazilian culture.",
        category: "beach",
        duration: "8 Days",
        groupSize: "2-6 People",
        difficulty: "Easy",
        rating: 4.7,
        reviews: 187,
        price: 1999,
        discount: 2499,
        perPerson: true,
        badge: "Vibrant",
        tags: ["Copacabana", "Samba", "Brazilian Culture", "Beach Sports", "Nightlife"],
        inclusions: ["Beachfront Hotel", "Beach Sports Equipment", "Samba Show Tickets", "Breakfast", "City Tour"],
        highlights: ["Copacabana Beach", "Christ the Redeemer", "Sugar Loaf Mountain", "Samba Night", "Brazilian BBQ"]
    },
    {
        id: 62,
        title: "South Africa Garden Route Beaches",
        location: "Garden Route, South Africa",
        image: "https://ucarecdn.com/8673ebc2-1543-4f94-9353-115493fda6e5/-/crop/1023x538/0,64/-/resize/1200x630/",
        description: "9-day coastal journey along South Africa's famous Garden Route with whale watching and dramatic coastal scenery.",
        category: "beach",
        duration: "9 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.6,
        reviews: 134,
        price: 2199,
        discount: 2699,
        perPerson: true,
        badge: "Coastal",
        tags: ["Whale Watching", "Coastal Drive", "Wildlife", "Wine", "Scenic"],
        inclusions: ["Coastal Accommodation", "Car Rental", "National Park Fees", "Breakfast", "Whale Watching Tour"],
        highlights: ["Whale Watching Season", "Knysna Heads", "Tsitsikamma Forest", "Wine Tasting", "Bungee Jumping"]
    },
    
    // Mountain Adventures (IDs 63-64)
    {
        id: 63,
        title: "Atlas Mountains Berber Culture Trek",
        location: "Atlas Mountains, Morocco",
        image: "https://www.amazighvoyage.com/wp-content/uploads/thumb_15656013_cover_header-1.jpg",
        description: "7-day cultural trek through Morocco's Atlas Mountains, staying with Berber families and experiencing traditional mountain life.",
        category: "mountain",
        duration: "7 Days",
        groupSize: "4-10 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 156,
        price: 1799,
        discount: 2199,
        perPerson: true,
        badge: "Cultural",
        tags: ["Berber Culture", "Trekking", "Traditional Villages", "Morocco", "Atlas"],
        inclusions: ["Mountain Guide", "Berber Home Stays", "All Meals", "Transport", "Cultural Experiences"],
        highlights: ["Toubkal National Park", "Berber Village Stay", "Traditional Mint Tea", "Mountain Passes", "Local Crafts"]
    },
    {
        id: 64,
        title: "Romanian Carpathian Mountains",
        location: "Carpathian Mountains, Romania",
        image: "https://pohcdn.com/sites/default/files/styles/node__blog_post__bp_banner/public/2020-10/Rucar-Bran.jpg",
        description: "8-day exploration of Romania's Carpathian Mountains with medieval castles and pristine wilderness.",
        category: "mountain",
        duration: "8 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.5,
        reviews: 112,
        price: 1899,
        discount: 2299,
        perPerson: true,
        badge: "Historical",
        tags: ["Castles", "Wilderness", "Hiking", "Transylvania", "European"],
        inclusions: ["Mountain Lodge", "All Meals", "Castle Entries", "Local Guide", "Transportation"],
        highlights: ["Bran Castle", "Piatra Craiului National Park", "Brown Bear Watching", "Traditional Villages", "Saxon Fortresses"]
    },
    
    // City Breaks (IDs 65-66)
    {
        id: 65,
        title: "Berlin Creative & Historical Tour",
        location: "Berlin, Germany",
        image: "https://cdn.contexttravel.com/image/upload/w_1500,q_60/v1685641593/blog/5%20Days%20in%20Belrin/2.jpg",
        description: "5-day exploration of Berlin's rich history, vibrant art scene, and modern architecture.",
        category: "city",
        duration: "5 Days",
        groupSize: "2-6 People",
        difficulty: "Easy",
        rating: 4.6,
        reviews: 178,
        price: 1699,
        discount: 2099,
        perPerson: true,
        badge: "Historical",
        tags: ["History", "Art", "Architecture", "Museums", "Nightlife"],
        inclusions: ["Central Hotel", "Museum Pass", "Walking Tours", "Public Transport Pass", "Guided Tours"],
        highlights: ["Berlin Wall Memorial", "Museum Island", "Reichstag Building", "Street Art Tour", "Berlin Nightlife"]
    },
    {
        id: 66,
        title: "Lisbon Hills & Heritage",
        location: "Lisbon, Portugal",
        image: "https://en.kampaoh.com/wp-content/uploads/2024/06/SPAIN-2024-06-20T134315.647.jpg",
        description: "6-day discovery of Lisbon's seven hills, historic trams, and Portuguese cuisine.",
        category: "city",
        duration: "6 Days",
        groupSize: "2-4 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 165,
        price: 1799,
        discount: 2199,
        perPerson: true,
        badge: "Heritage",
        tags: ["Historic Trams", "Portuguese Food", "Hills", "Fado Music", "Architecture"],
        inclusions: ["Historic District Hotel", "Tram Pass", "Food Tour", "Fado Show", "Walking Tours"],
        highlights: ["Tram 28 Ride", "Belém Tower", "Pastéis de Belém", "Alfama District", "Fado Dinner"]
    },
    
    // Cultural Tours (IDs 67-68)
    {
        id: 67,
        title: "Myanmar Ancient Kingdoms",
        location: "Bagan, Myanmar",
        image: "https://cdn.britannica.com/12/61412-050-A4FCE8CE/Ruins-pagodas-shrines-Buddhist-Myanmar-Pagan.jpg",
        description: "8-day journey through Myanmar's ancient temple complexes and traditional Burmese culture.",
        category: "cultural",
        duration: "8 Days",
        groupSize: "6-12 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 98,
        price: 2099,
        discount: 2599,
        perPerson: true,
        badge: "Ancient",
        tags: ["Temples", "Buddhism", "Ancient Cities", "Traditional Culture", "UNESCO"],
        inclusions: ["Hotel Accommodation", "Temple Passes", "Local Guide", "Traditional Meals", "Internal Flights"],
        highlights: ["Bagan Temple Sunrise", "Inle Lake Floating Villages", "Mandalay Palace", "Traditional Puppet Show", "Monastery Visit"]
    },
    {
        id: 68,
        title: "Iran Persian Empire Heritage",
        location: "Isfahan, Iran",
        image: "https://images.theconversation.com/files/308842/original/file-20200107-123395-uque29.jpg?ixlib=rb-4.1.0&rect=49%2C876%2C5472%2C2736&q=45&auto=format&w=1356&h=668&fit=crop",
        description: "10-day exploration of Iran's magnificent Persian architecture and ancient civilization.",
        category: "cultural",
        duration: "10 Days",
        groupSize: "8-16 People",
        difficulty: "Moderate",
        rating: 4.8,
        reviews: 87,
        price: 2499,
        discount: 2999,
        perPerson: true,
        badge: "Persian",
        tags: ["Persian Architecture", "Ancient History", "Islamic Art", "Bazaars", "Culture"],
        inclusions: ["Heritage Hotels", "All Meals", "Expert Guide", "All Entries", "Transport"],
        highlights: ["Naqsh-e Jahan Square", "Persepolis Ruins", "Persian Gardens", "Traditional Tea Houses", "Carpet Weaving"]
    },
    
    // Luxury Escapes (IDs 69-70)
    {
        id: 69,
        title: "Private Island Retreat Seychelles",
        location: "Private Island, Seychelles",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwY-zs8M-TkxFGZXhCQpdJ-dKGtPOIlCKXl_DQl87-E5Avc3Da3tQ_Lq7YMXeifoXxeMY&usqp=CAU",
        description: "7-day exclusive private island experience with personal staff and complete privacy in the Seychelles.",
        category: "luxury",
        duration: "7 Days",
        groupSize: "2-6 People",
        difficulty: "Relaxing",
        rating: 5.0,
        reviews: 76,
        price: 8999,
        discount: 10999,
        perPerson: true,
        badge: "Private",
        tags: ["Private Island", "Exclusive", "Personal Staff", "Seclusion", "Ultimate Luxury"],
        inclusions: ["Entire Private Island", "Personal Chef & Staff", "Private Yacht", "Helicopter Transfers", "All Inclusive"],
        highlights: ["Complete Island Privacy", "Personalized Dining", "Private Beach", "Personal Butler", "Custom Activities"]
    },
    {
        id: 70,
        title: "Venice Palazzo Waterfront Luxury",
        location: "Venice, Italy",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM0C5n_rZ2e9TU8GSVRiCqQDE1s-liKrBzxw&s",
        description: "5-day luxury stay in a 15th-century Venetian palazzo with private gondola and personal concierge.",
        category: "luxury",
        duration: "5 Days",
        groupSize: "2 People",
        difficulty: "Relaxing",
        rating: 4.9,
        reviews: 143,
        price: 6999,
        discount: 8499,
        perPerson: true,
        badge: "Palazzo",
        tags: ["Venetian Palace", "Private Gondola", "Art Collections", "Fine Dining", "Historical"],
        inclusions: ["Palazzo Suite", "Private Gondola", "Personal Concierge", "Michelin Dining", "Art Tours"],
        highlights: ["Private Palace Stay", "Exclusive Art Collection", "Gondola Serenade", "Private Mask Making", "Venetian Ball"]
    },
    
    // Island Adventures (IDs 71-72)
    {
        id: 71,
        title: "Komodo Island Dragon Expedition",
        location: "Komodo Island, Indonesia",
        image: "https://images.squarespace-cdn.com/content/v1/64a5509d9a63b113785cda35/05e19117-4cb1-42ae-91e5-684313ef5055/Komodo-Island.jpg",
        description: "6-day adventure to see Komodo dragons in their natural habitat with island hopping and snorkeling.",
        category: "island",
        duration: "6 Days",
        groupSize: "4-10 People",
        difficulty: "Moderate",
        rating: 4.7,
        reviews: 156,
        price: 1799,
        discount: 2199,
        perPerson: true,
        badge: "Wildlife",
        tags: ["Komodo Dragons", "Snorkeling", "Island Hopping", "Wildlife", "Adventure"],
        inclusions: ["Liveaboard Boat", "Park Fees", "Snorkeling Gear", "Meals", "Guide"],
        highlights: ["Komodo Dragon Viewing", "Pink Beach", "Manta Ray Spotting", "Island Trekking", "Traditional Villages"]
    },
    {
        id: 72,
        title: "Vanuatu Volcano & Culture Islands",
        location: "Vanuatu, South Pacific",
        image: "https://www.vanuatuindependent.com/wp-content/uploads/2025/04/Mount-Yasur-Travel-Guide.jpeg",
        description: "8-day exploration of Vanuatu's active volcanoes, traditional customs, and pristine islands.",
        category: "island",
        duration: "8 Days",
        groupSize: "4-8 People",
        difficulty: "Moderate",
        rating: 4.6,
        reviews: 89,
        price: 2399,
        discount: 2899,
        perPerson: true,
        badge: "Volcanic",
        tags: ["Active Volcano", "Traditional Culture", "Island Life", "Adventure", "Pacific"],
        inclusions: ["Island Accommodation", "Volcano Guide", "Cultural Experiences", "Meals", "Internal Flights"],
        highlights: ["Mount Yasur Volcano", "Custom Village Stay", "Blue Holes Swimming", "Cargo Cult Culture", "Traditional Dance"]
    }
];

// destinationsData = [ ... your existing array data ... ]

// Gallery State
let currentIndex = 0;
const itemsPerLoad = 9;
let currentFilter = 'all';
let currentSort = 'popular';
let isLoading = false;
let allDestinationsLoaded = false;
let displayedDestinations = [];

// DOM Elements
const destinationsGrid = document.getElementById('destinations-grid');
const loadMoreBtn = document.getElementById('load-more');
const destinationCount = document.getElementById('destination-count');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sort-select');
const quickviewModal = document.getElementById('quickview-modal');
const quickviewBody = document.getElementById('quickview-body');
const quickviewClose = document.getElementById('quickview-close');
const backToTopBtn = document.getElementById('back-to-top');
const quickviewTitle = document.getElementById('quickview-title');
const quickviewLocation = document.getElementById('quickview-location');

// ==================== NOTIFICATION SYSTEM ====================

function showNotification(message, type = 'success') {
    // Remove existing notifications
    document.querySelectorAll('.custom-notification').forEach(n => n.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `custom-notification notification-${type}`;
    
    // Set icon based on type
    let icon = 'fas fa-check-circle';
    let color = '#10b981'; // Success green
    
    if (type === 'error') {
        icon = 'fas fa-exclamation-circle';
        color = '#ef4444';
    } else if (type === 'warning') {
        icon = 'fas fa-exclamation-triangle';
        color = '#f59e0b';
    } else if (type === 'info') {
        icon = 'fas fa-info-circle';
        color = '#3b82f6';
    }
    
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon" style="color: ${color}">
                <i class="${icon}"></i>
            </div>
            <div class="notification-message">
                <strong>${type.charAt(0).toUpperCase() + type.slice(1)}!</strong>
                <p>${message}</p>
            </div>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Show animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Initialize Gallery
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing gallery with all categories...');
    initializeGallery();
    setupEventListeners();
    setupCategoryCounters();
    setupMobileNavigation();
});

function setupMobileNavigation() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', () => {
            navbarCollapse.classList.toggle('show');
            navbarToggler.setAttribute('aria-expanded', navbarCollapse.classList.contains('show'));
        });
        
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && 
                !navbarToggler.contains(e.target) && 
                !navbarCollapse.contains(e.target) && 
                navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
                navbarToggler.setAttribute('aria-expanded', 'false');
            }
        });
        
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768 && navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                    navbarToggler.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }
}

function initializeGallery() {
    console.log('Loading all destinations...');
    displayedDestinations = getFilteredAndSortedData();
    loadMoreDestinations();
    updateDestinationCount();
    
    if (currentIndex >= displayedDestinations.length) {
        loadMoreBtn.style.display = 'none';
    }
}

function getFilteredAndSortedData() {
    let data = [...destinationsData];
    
    if (currentFilter !== 'all') {
        data = data.filter(item => item.category === currentFilter);
    }
    
    data.sort((a, b) => {
        switch (currentSort) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'duration':
                return parseInt(a.duration) - parseInt(b.duration);
            case 'popular':
            default:
                return b.rating - a.rating;
        }
    });
    
    return data;
}

// Setup category counters without duplication
function setupCategoryCounters() {
    const categories = {
        'all': destinationsData.length,
        'beach': destinationsData.filter(d => d.category === 'beach').length,
        'mountain': destinationsData.filter(d => d.category === 'mountain').length,
        'city': destinationsData.filter(d => d.category === 'city').length,
        'cultural': destinationsData.filter(d => d.category === 'cultural').length,
        'luxury': destinationsData.filter(d => d.category === 'luxury').length,
        'island': destinationsData.filter(d => d.category === 'island').length
    };
    
    filterButtons.forEach(button => {
        const filter = button.getAttribute('data-filter');
        const count = categories[filter];
        
        // Remove any existing count span first
        const existingCount = button.querySelector('.filter-count');
        if (existingCount) {
            existingCount.remove();
        }
        
        // Add new count span if count > 0
        if (count > 0) {
            const countSpan = document.createElement('span');
            countSpan.className = 'filter-count';
            countSpan.textContent = count;
            button.appendChild(countSpan);
        }
    });
}

function loadMoreDestinations() {
    if (isLoading || allDestinationsLoaded) return;
    
    isLoading = true;
    loadMoreBtn.disabled = true;
    loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Loading...';
    
    setTimeout(() => {
        const startIndex = currentIndex;
        const endIndex = Math.min(startIndex + itemsPerLoad, displayedDestinations.length);
        
        for (let i = startIndex; i < endIndex; i++) {
            createDestinationCard(displayedDestinations[i]);
        }
        
        currentIndex = endIndex;
        
        if (currentIndex >= displayedDestinations.length) {
            allDestinationsLoaded = true;
            loadMoreBtn.style.display = 'none';
        }
        
        isLoading = false;
        loadMoreBtn.disabled = false;
        loadMoreBtn.innerHTML = '<i class="fas fa-plus-circle me-2"></i>Load More Destinations';
        updateDestinationCount();
        
        setTimeout(() => {
            animateDestinationCards();
        }, 100);
    }, 300);
}

// Create destination card with only eye button (no book button)
function createDestinationCard(destination) {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.setAttribute('data-id', destination.id);
    card.setAttribute('data-category', destination.category);
    
    const priceDisplay = destination.perPerson 
        ? `$${destination.price.toLocaleString()} <span class="price-per">/person</span>`
        : `$${destination.price.toLocaleString()} <span class="price-per">/total</span>`;
    
    const oldPrice = destination.discount 
        ? `<span class="old-price-display">$${destination.discount}</span>`
        : '';
    
    const badge = destination.badge 
        ? `<div class="card-badge ${destination.badge.toLowerCase().replace(/\s+/g, '-')}">${destination.badge}</div>`
        : '';
    
    const fullStars = Math.floor(destination.rating);
    const hasHalfStar = destination.rating % 1 >= 0.5;
    const stars = '★'.repeat(fullStars) + (hasHalfStar ? '½' : '');
    
    const tags = destination.tags ? 
        `<div class="card-tags">
            ${destination.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>` : '';
    
    // Only eye button, no book button in card
    card.innerHTML = `
        ${badge}
        <div class="card-image">
            <img src="https://via.placeholder.com/800x600/005587/FFFFFF?text=Loading..." alt="${destination.title}" loading="lazy" data-src="${destination.image}">
            <div class="card-rating">
                <span class="stars">${stars}</span>
                <span>${destination.rating} (${destination.reviews})</span>
            </div>
        </div>
        <div class="card-content">
            <div class="card-header">
                <h3>${destination.title}</h3>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${destination.location}
                </div>
            </div>
            <p class="card-description">${destination.description}</p>
            ${tags}
            <div class="card-details">
                <div class="detail-item">
                    <i class="fas fa-calendar"></i>
                    <span class="detail-label">Duration</span>
                    <span class="detail-value">${destination.duration}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-users"></i>
                    <span class="detail-label">Group Size</span>
                    <span class="detail-value">${destination.groupSize}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-mountain"></i>
                    <span class="detail-label">Difficulty</span>
                    <span class="detail-value">${destination.difficulty}</span>
                </div>
            </div>
            <div class="card-footer">
                <div class="card-price">
                    <span class="price-label">From</span>
                    <div class="price-amount">
                        ${oldPrice}${priceDisplay}
                    </div>
                </div>
                <div class="card-actions">
                    <button class="btn-quickview" data-id="${destination.id}" title="View Details">
                        <i class="fas fa-eye"></i>
                        <span class="btn-quickview-text">View More</span>    
                    </button>
                </div>
            </div>
        </div>
    `;
    
    destinationsGrid.appendChild(card);
    
    const imgElement = card.querySelector('.card-image img');
    loadImageWithRetry(imgElement);
    
    const quickviewBtn = card.querySelector('.btn-quickview');
    
    if (quickviewBtn) {
        quickviewBtn.addEventListener('click', () => openQuickview(destination.id));
    }
}

function loadImageWithRetry(imgElement) {
    const src = imgElement.getAttribute('data-src');
    const altText = imgElement.alt;
    
    const img = new Image();
    img.onload = function() {
        imgElement.src = src;
        imgElement.classList.add('loaded');
        if (imgElement.parentElement) {
            imgElement.parentElement.classList.add('loaded');
        }
    };
    
    img.onerror = function() {
        imgElement.src = `https://via.placeholder.com/800x600/005587/FFFFFF?text=${encodeURIComponent(altText.substring(0, 30))}`;
        imgElement.classList.add('loaded');
        if (imgElement.parentElement) {
            imgElement.parentElement.classList.add('loaded');
        }
        console.warn(`Failed to load image: ${src}`);
    };
    
    img.src = src;
}

function animateDestinationCards() {
    const cards = document.querySelectorAll('.destination-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function updateDestinationCount() {
    const showing = Math.min(currentIndex, displayedDestinations.length);
    const total = displayedDestinations.length;
    
    if (destinationCount) {
        destinationCount.innerHTML = `Showing <span>${showing}</span> of <span>${total}</span> destinations`;
    }
}

// Wikipedia API Functions
async function fetchWikipediaInfo(searchTerm) {
    try {
        const response = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&format=json&origin=*`);
        const data = await response.json();
        
        if (data.query && data.query.search.length > 0) {
            const firstResult = data.query.search[0];
            
            const pageResponse = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=extracts|pageimages&exintro=true&explaintext=true&titles=${encodeURIComponent(firstResult.title)}&format=json&origin=*&pithumbsize=400`);
            const pageData = await pageResponse.json();
            
            const pages = pageData.query.pages;
            const pageId = Object.keys(pages)[0];
            const page = pages[pageId];
            
            return {
                title: page.title,
                extract: page.extract ? page.extract.substring(0, 300) + '...' : 'No description available',
                pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
                thumbnail: page.thumbnail ? page.thumbnail.source : null
            };
        }
        return null;
    } catch (error) {
        console.error('Error fetching Wikipedia data:', error);
        return null;
    }
}

async function fetchWikimediaImages(searchTerm) {
    try {
        const response = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&format=json&origin=*`);
        const data = await response.json();
        
        if (data.query && data.query.search.length > 0) {
            const images = [];
            const titles = data.query.search.slice(0, 3).map(item => item.title);
            
            for (const title of titles) {
                const imageResponse = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json&origin=*`);
                const imageData = await imageResponse.json();
                
                const pages = imageData.query.pages;
                const pageId = Object.keys(pages)[0];
                const page = pages[pageId];
                
                if (page.imageinfo && page.imageinfo[0]) {
                    images.push({
                        url: page.imageinfo[0].url,
                        title: page.title.replace('File:', '').replace(/\.[^/.]+$/, '')
                    });
                }
            }
            return images;
        }
        return [];
    } catch (error) {
        console.error('Error fetching Wikimedia images:', error);
        return [];
    }
}

async function openQuickview(destinationId) {
    const destination = destinationsData.find(d => d.id === destinationId);
    if (!destination) return;
    
    if (quickviewTitle) quickviewTitle.textContent = destination.title;
    if (quickviewLocation) quickviewLocation.textContent = destination.location;
    
    quickviewBody.innerHTML = `
        <div class="quickview-loading">
            <div class="loading-wave">
                <div class="wave-line"></div>
                <div class="wave-line"></div>
                <div class="wave-line"></div>
                <div class="wave-line"></div>
            </div>
            <p class="loading-text">Loading amazing details...</p>
        </div>
    `;
    
    quickviewModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    try {
        const [wikiInfo, wikimediaImages] = await Promise.all([
            fetchWikipediaInfo(destination.location),
            fetchWikimediaImages(destination.title)
        ]);
        
        renderQuickviewContent(destination, wikiInfo, wikimediaImages);
        
    } catch (error) {
        console.error('Error loading quickview:', error);
        quickviewBody.innerHTML = `
            <div style="padding: 2rem; text-align: center; color: #666;">
                <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h3>Unable to load details</h3>
                <p>Please check your internet connection and try again.</p>
                <button onclick="closeQuickview()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #005587; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    Close
                </button>
            </div>
        `;
    }
}

function renderQuickviewContent(destination, wikiInfo, wikimediaImages) {
    const inclusionsList = destination.inclusions.map(item => `
        <li>
            <i class="fas fa-check-circle text-success"></i>
            <span>${item}</span>
        </li>
    `).join('');
    
    const highlightsList = destination.highlights.map((item, index) => `
        <div class="highlight-item">
            <div class="highlight-number">${index + 1}</div>
            <div class="highlight-content">
                <h4>${item}</h4>
                <p>Experience this amazing highlight during your trip</p>
            </div>
        </div>
    `).join('');
    
    const tagsList = destination.tags.map(tag => `
        <span class="tag ${getTagColor(tag)}">${tag}</span>
    `).join('');
    
    const ratingStars = Array.from({length: 5}, (_, i) => `
        <i class="fas fa-star${i < Math.floor(destination.rating) ? ' filled' : (i < destination.rating ? ' half-filled' : '')}"></i>
    `).join('');
    
    const mainImage = `
        <div class="main-image">
            <img src="${destination.image}" 
                 alt="${destination.title}"
                 onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1935&auto=format&fit=crop'">
            <div class="image-overlay">
                <div class="overlay-content">
                    <h3>${destination.title}</h3>
                    <p>${destination.location}</p>
                </div>
                <div class="image-badges">
                    <span class="badge badge-best">${destination.badge || 'Popular'}</span>
                    <span class="badge badge-category">${destination.category.charAt(0).toUpperCase() + destination.category.slice(1)}</span>
                </div>
            </div>
        </div>
    `;
    
    const additionalImages = wikimediaImages.slice(0, 3).map((img, index) => `
        <div class="gallery-thumb ${index === 0 ? 'active' : ''}" onclick="changeMainImage(this, '${img.url}')">
            <img src="${img.url}" alt="${img.title}" 
                 onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1935&auto=format&fit=crop'}">
            <div class="thumb-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        </div>
    `).join('');
    
    const wikipediaSection = wikiInfo ? `
        <div class="wiki-preview">
            <div class="wiki-header">
                <div class="wiki-icon">
                    <i class="fab fa-wikipedia-w"></i>
                </div>
                <div class="wiki-title">
                    <h4>Destination Insights</h4>
                    <p>Powered by Wikipedia</p>
                </div>
                <a href="${wikiInfo.pageUrl}" target="_blank" class="wiki-direct-link" data-title="${wikiInfo.title}">
                    <span>Explore on Wikipedia</span>
                    <i class="fas fa-external-link-alt"></i>
                </a>
            </div>
            <div class="wiki-preview-content">
                <p class="wiki-excerpt">${wikiInfo.extract}</p>
                <div class="wiki-actions">
                    <button class="btn-read-more" onclick="window.open('${wikiInfo.pageUrl}', '_blank')">
                        <i class="fas fa-book-open"></i>
                        Read Full Article
                    </button>
                    <button class="btn-copy-link" onclick="copyToClipboard('${wikiInfo.pageUrl}')">
                        <i class="fas fa-link"></i>
                        Copy Link
                    </button>
                </div>
            </div>
        </div>
    ` : '';
    
    const statsCards = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-clock"></i>
                </div>
                <div class="stat-content">
                    <h4>${destination.duration}</h4>
                    <p>Duration</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-content">
                    <h4>${destination.groupSize}</h4>
                    <p>Group Size</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-mountain"></i>
                </div>
                <div class="stat-content">
                    <h4>${destination.difficulty}</h4>
                    <p>Difficulty</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-star"></i>
                </div>
                <div class="stat-content">
                    <h4>${destination.rating}/5</h4>
                    <p>Rating</p>
                </div>
            </div>
        </div>
    `;
    
    quickviewBody.innerHTML = `
        <div class="quickview-main">
            <!-- Image Gallery -->
            <div class="image-gallery-section">
                ${mainImage}
                <div class="gallery-thumbs">
                    ${additionalImages}
                </div>
            </div>
            
            <!-- Tags -->
            <div class="tags-section">
                <h3>Experience Tags</h3>
                <div class="tags-container">
                    ${tagsList}
                </div>
            </div>
            
            <!-- Description -->
            <div class="description-section">
                <h3>About This Journey</h3>
                <p class="description-text">${destination.description}</p>
            </div>
            
            <!-- Wikipedia Section -->
            ${wikipediaSection}
            
            <!-- Highlights -->
            <div class="highlights-section">
                <h3>Journey Highlights</h3>
                <div class="highlights-grid">
                    ${highlightsList}
                </div>
            </div>
        </div>
        
        <div class="quickview-sidebar">
            <!-- Stats Cards -->
            ${statsCards}
            
            <!-- Price Card -->
            <div class="price-card">
                <div class="price-header">
                    <h3>Package Price</h3>
                    <div class="rating-display">
                        ${ratingStars}
                        <span>${destination.rating} (${destination.reviews} reviews)</span>
                    </div>
                </div>
                
                <div class="price-content">
                    <div class="price-breakdown">
                        <div class="price-item">
                            <span>Base Price</span>
                            <span>$${destination.price.toLocaleString()}</span>
                        </div>
                        ${destination.discount ? `
                        <div class="price-item discount">
                            <span>Discount</span>
                            <span>-$${(destination.discount - destination.price).toLocaleString()}</span>
                        </div>
                        ` : ''}
                        <div class="price-total">
                            <span>Total</span>
                            <span class="total-amount">$${destination.price.toLocaleString()}</span>
                        </div>
                        <div class="price-note">
                            <i class="fas fa-info-circle"></i>
                            ${destination.perPerson ? 'Price per person' : 'Total package price'}
                        </div>
                    </div>
                    
                    <div class="cta-buttons">
                        <button class="btn-book-now" onclick="bookDestination(${destination.id})">
                            <i class="fas fa-shopping-cart"></i>
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Inclusions -->
            <div class="inclusions-section">
                <h3>What's Included</h3>
                <ul class="inclusions-list">
                    ${inclusionsList}
                </ul>
            </div>
            
            <!-- Quick Actions -->
            <div class="quick-actions">
                <button class="action-btn" onclick="shareDestination(${destination.id})">
                    <i class="fas fa-share-alt"></i>
                    Share
                </button>
                <button class="action-btn" onclick="openInMap('${destination.location}')">
                    <i class="fas fa-map"></i>
                    View Map
                </button>
            </div>
        </div>
    `;
    
    addQuickviewEventListeners();
}

function getTagColor(tag) {
    const colors = {
        'Luxury': 'tag-luxury',
        'Adventure': 'tag-adventure',
        'Romantic': 'tag-romantic',
        'Cultural': 'tag-cultural',
        'Beach': 'tag-beach',
        'Mountain': 'tag-mountain',
        'City': 'tag-city',
        'Island': 'tag-island'
    };
    return colors[tag] || 'tag-default';
}

function addQuickviewEventListeners() {
    const wikiLinks = quickviewBody.querySelectorAll('.wiki-direct-link');
    wikiLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const title = link.dataset.title;
            console.log(`User clicked Wikipedia link for: ${title}`);
        });
    });
}

function changeMainImage(thumbElement, newImageUrl) {
    const mainImage = document.querySelector('.main-image img');
    const thumbs = document.querySelectorAll('.gallery-thumb');
    
    thumbs.forEach(thumb => thumb.classList.remove('active'));
    thumbElement.classList.add('active');
    
    mainImage.style.opacity = '0';
    setTimeout(() => {
        mainImage.src = newImageUrl;
        mainImage.style.opacity = '1';
    }, 200);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Link copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy: ', err);
        showNotification('Failed to copy link', 'error');
    });
}

function saveToWishlist(destinationId) {
    const destination = destinationsData.find(d => d.id === destinationId);
    if (destination) {
        let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        
        if (!wishlist.find(item => item.id === destinationId)) {
            wishlist.push({
                id: destination.id,
                title: destination.title,
                image: destination.image,
                price: destination.price,
                addedAt: new Date().toISOString()
            });
            
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            showNotification('Added to wishlist!', 'success');
        } else {
            showNotification('Already in wishlist', 'info');
        }
    }
}

function downloadItinerary(destinationId) {
    const destination = destinationsData.find(d => d.id === destinationId);
    if (destination) {
        showNotification('Downloading itinerary PDF...', 'info');
        // In a real implementation, you would trigger a file download here
        // For now, just show a notification
        setTimeout(() => {
            showNotification('Itinerary downloaded successfully!', 'success');
        }, 1500);
    }
}

function openInMap(location) {
    const encodedLocation = encodeURIComponent(location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedLocation}`, '_blank');
}

function closeQuickview() {
    quickviewModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function bookDestination(destinationId) {
    showBookingModal(destinationId);
}

function shareDestination(destinationId) {
    const destination = destinationsData.find(d => d.id === destinationId);
    if (destination && navigator.share) {
        navigator.share({
            title: destination.title,
            text: `Check out ${destination.title} on Vivas Trip!`,
            url: window.location.href + `?destination=${destinationId}`
        }).then(() => {
            showNotification('Shared successfully!', 'success');
        }).catch(() => {
            showNotification('Share cancelled', 'info');
        });
    } else {
        copyToClipboard(window.location.href + `?destination=${destinationId}`);
    }
}

function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentFilter = button.getAttribute('data-filter');
            
            resetAndReload();
        });
    });
    
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            resetAndReload();
        });
    }
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loadMoreDestinations();
        });
    }
    
    if (quickviewClose) {
        quickviewClose.addEventListener('click', closeQuickview);
    }
    
    if (quickviewModal) {
        quickviewModal.addEventListener('click', (e) => {
            if (e.target === quickviewModal) {
                closeQuickview();
            }
        });
    }
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    window.addEventListener('scroll', () => {
        if (backToTopBtn) {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
        
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        if (!isLoading && !allDestinationsLoaded) {
            const scrollPosition = window.scrollY + window.innerHeight;
            const pageHeight = document.documentElement.scrollHeight;
            
            if (scrollPosition > pageHeight - 800) {
                loadMoreDestinations();
            }
        }
    });
    
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', () => {
            navbarCollapse.classList.toggle('show');
        });
    }
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && quickviewModal.classList.contains('show')) {
            closeQuickview();
        }
    });
    
    console.log('Event listeners setup complete');
}

function resetAndReload() {
    destinationsGrid.innerHTML = '';
    currentIndex = 0;
    allDestinationsLoaded = false;
    if (loadMoreBtn) {
        loadMoreBtn.style.display = 'inline-flex';
    }
    
    displayedDestinations = getFilteredAndSortedData();
    loadMoreDestinations();
}

window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        const img = e.target;
        const altText = img.alt || 'Travel Destination';
        console.warn('Image failed to load:', img.src);
        
        img.src = `https://via.placeholder.com/800x600/005587/FFFFFF?text=${encodeURIComponent(altText.substring(0, 30))}`;
        img.classList.add('loaded');
        if (img.parentElement) {
            img.parentElement.classList.add('loaded');
        }
    }
}, true);

function showBookingModal(destinationId) {
    const destination = destinationsData.find(d => d.id === destinationId);
    if (!destination) return;

    // Remove any existing modal
    const existingModal = document.querySelector('.booking-modal');
    if (existingModal) existingModal.remove();

    // Generate booking ID
    const bookingId = 'VT' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 6).toUpperCase();

    const modalHTML = `
        <div class="booking-modal">
            <div class="modal-overlay" onclick="closeBookingModal()"></div>
            <div class="modal-container">
                <div class="modal-header">
                    <div class="modal-title">
                        <h3><i class="fas fa-plane me-2"></i>Book Your Adventure</h3>
                        <p class="modal-subtitle">${destination.title}</p>
                    </div>
                    <button type="button" class="modal-close" onclick="closeBookingModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <!-- Destination Summary -->
                    <div class="destination-summary">
                        <div class="summary-card">
                            <div class="summary-image">
                                <img src="${destination.image}" 
                                     alt="${destination.title}"
                                     onerror="this.src='https://via.placeholder.com/400x300/005587/FFFFFF?text=Travel+Destination'">
                            </div>
                            <div class="summary-content">
                                <h4>${destination.title}</h4>
                                <p class="summary-location">
                                    <i class="fas fa-map-marker-alt text-primary"></i>
                                    ${destination.location}
                                </p>
                                <div class="summary-details">
                                    <span class="detail-item">
                                        <i class="fas fa-calendar"></i>
                                        ${destination.duration}
                                    </span>
                                    <span class="detail-item">
                                        <i class="fas fa-users"></i>
                                        ${destination.groupSize}
                                    </span>
                                    <span class="detail-item">
                                        <i class="fas fa-mountain"></i>
                                        ${destination.difficulty}
                                    </span>
                                </div>
                                <div class="summary-price">
                                    <div class="price-display">
                                        <span class="price-label">Base Price:</span>
                                        <span class="price-amount">$${destination.price.toLocaleString()}</span>
                                        <span class="price-per">${destination.perPerson ? 'per person' : 'total package'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Booking Form -->
                    <form id="booking-form" class="booking-form" data-destination-id="${destinationId}" data-booking-id="${bookingId}">
                        
                        <!-- ==================== Personal Information ==================== -->
                        <div class="form-section">
                            <h4><i class="fas fa-user-circle me-2"></i>Traveler Information</h4>

                            <div class="form-grid">
                                <!-- First Name -->
                                <div class="form-group">
                                    <label for="first_name" class="form-label">
                                        <i class="fas fa-user"></i> First Name *
                                    </label>
                                    <input type="text" id="first_name" name="first_name" 
                                           class="form-input" required placeholder="John">
                                </div>

                                <!-- Last Name -->
                                <div class="form-group">
                                    <label for="last_name" class="form-label">
                                        <i class="fas fa-user"></i> Last Name *
                                    </label>
                                    <input type="text" id="last_name" name="last_name" 
                                           class="form-input" required placeholder="Doe">
                                </div>

                                <!-- Email -->
                                <div class="form-group">
                                    <label for="email" class="form-label">
                                        <i class="fas fa-envelope"></i> Email Address *
                                    </label>
                                    <input type="email" id="email" name="email"
                                           class="form-input" required placeholder="john@example.com">
                                </div>

                                <!-- Phone -->
                                <div class="form-group">
                                    <label for="phone" class="form-label">
                                        <i class="fas fa-phone"></i> Phone Number *
                                    </label>
                                    <input type="tel" id="phone" name="phone"
                                           class="form-input" required placeholder="+1 (234) 567-8900">
                                </div>

                                <!-- Date of Birth -->
                                <div class="form-group">
                                    <label for="date_of_birth" class="form-label">
                                        <i class="fas fa-birthday-cake"></i> Date of Birth *
                                    </label>
                                    <input type="date" id="date_of_birth" name="date_of_birth"
                                           class="form-input" required>
                                </div>

                                <!-- Passport Number -->
                                <div class="form-group">
                                    <label for="passport_number" class="form-label">
                                        <i class="fas fa-passport"></i> Passport Number *
                                    </label>
                                    <input type="text" id="passport_number" name="passport_number"
                                           class="form-input" required placeholder="P123456">
                                </div>

                                <!-- Number of Travelers (Max 5) -->
                                <div class="form-group">
                                    <label for="travelers_count" class="form-label">
                                        <i class="fas fa-user-friends"></i> Number of Travelers *
                                        <small class="text-muted">(Max 5)</small>
                                    </label>
                                    <div class="traveler-selector">
                                        <button type="button" class="traveler-btn minus" onclick="adjustTravelers(-1)">
                                            <i class="fas fa-minus"></i>
                                        </button>
                                        <input type="number" id="travelers_count" name="travelers_count"
                                               class="traveler-count" value="1" min="1" max="5" readonly required>
                                        <button type="button" class="traveler-btn plus" onclick="adjustTravelers(1)">
                                            <i class="fas fa-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- ==================== Travel Details ==================== -->
                        <div class="form-section">
                            <h4><i class="fas fa-calendar-alt me-2"></i>Travel Details</h4>
                            
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="travel_date" class="form-label">
                                        <i class="fas fa-calendar-day"></i> Travel Date *
                                    </label>
                                    <input type="date" id="travel_date" name="travel_date" required 
                                           class="form-input">
                                </div>
                                
                                <div class="form-group full-width">
                                    <label for="special_requests" class="form-label">
                                        <i class="fas fa-comment-dots"></i> Special Requests (Optional)
                                    </label>
                                    <textarea id="special_requests" name="special_requests" 
                                              class="form-input"
                                              rows="3"
                                              placeholder="Any dietary restrictions, accessibility needs, or special requirements..."></textarea>
                                </div>
                            </div>
                        </div>

                        <!-- ==================== Payment Details ==================== -->
                        <div class="form-section">
                            <h4><i class="fas fa-credit-card me-2"></i>Payment Details</h4>

                            <div class="form-grid">
                                <!-- Cardholder Name -->
                                <div class="form-group full-width">
                                    <label for="cardholder_name" class="form-label">
                                        <i class="fas fa-id-card"></i> Cardholder Name *
                                    </label>
                                    <input type="text" id="cardholder_name" name="cardholder_name"
                                           class="form-input" required placeholder="John Doe">
                                </div>

                                <!-- Card Number -->
                                <div class="form-group full-width">
                                    <label for="card_number" class="form-label">
                                        <i class="fas fa-credit-card"></i> Card Number *
                                    </label>
                                    <input type="text" id="card_number" name="card_number"
                                           class="form-input card-number" maxlength="19"
                                           placeholder="1234 5678 9012 3456" required>
                                </div>

                                <!-- Expiry Date and CVV -->
                                <div class="form-group">
                                    <label for="expiry_date" class="form-label">
                                        <i class="fas fa-clock"></i> Expiry Date *
                                    </label>
                                    <input type="text" id="expiry_date" name="expiry_date"
                                           class="form-input" maxlength="5" placeholder="MM/YY" required>
                                </div>

                                <div class="form-group">
                                    <label for="cvv" class="form-label">
                                        <i class="fas fa-lock"></i> CVV *
                                    </label>
                                    <input type="text" id="cvv" name="cvv"
                                           class="form-input" maxlength="4" required placeholder="123">
                                </div>
                            </div>
                            
                            <div class="card-icons">
                                <i class="fab fa-cc-visa"></i>
                                <i class="fab fa-cc-mastercard"></i>
                                <i class="fab fa-cc-amex"></i>
                                <i class="fab fa-cc-discover"></i>
                            </div>
                        </div>

                        <!-- ==================== Terms & Conditions ==================== -->
                        <div class="form-section">
                            <h4><i class="fas fa-file-contract me-2"></i>Terms & Conditions</h4>
                            
                            <div class="terms-container">
                                <div class="terms-content">
                                    <p>By completing this booking, you agree to our:</p>
                                    <ul>
                                        <li><i class="fas fa-check text-success"></i> Terms & Conditions</li>
                                        <li><i class="fas fa-check text-success"></i> Privacy Policy</li>
                                        <li><i class="fas fa-check text-success"></i> Cancellation Policy</li>
                                    </ul>
                                </div>
                                
                                <div class="form-check">
                                    <input type="checkbox" id="terms" name="terms" required>
                                    <label for="terms">
                                        I accept all terms and conditions *
                                    </label>
                                </div>
                            </div>
                        </div>

                        <!-- ==================== Payment Summary ==================== -->
                        <div class="form-section">
                            <div class="payment-summary">
                                <h4><i class="fas fa-receipt me-2"></i>Payment Summary</h4>
                                
                                <div class="summary-items">
                                    <div class="summary-item">
                                        <span>Base Price:</span>
                                        <span>$${destination.price.toLocaleString()}</span>
                                    </div>
                                    <div class="summary-item" id="travelers-summary">
                                        <span>Travelers:</span>
                                        <span>1 x $${destination.price.toLocaleString()}</span>
                                    </div>
                                    <div class="summary-item total">
                                        <span>Total Amount:</span>
                                        <span id="total-amount">$${destination.price.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- ==================== Form Actions ==================== -->
                        <div class="form-actions">
                            <button type="button" class="btn btn-cancel" onclick="closeBookingModal()">
                                <i class="fas fa-times me-2"></i>Cancel
                            </button>
                            <button type="submit" class="btn btn-submit" id="submit-booking">
                                <i class="fas fa-paper-plane me-2"></i>
                                Confirm Booking
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;

    // Insert modal into DOM
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Initialize form handling
    initializeBookingForm(destination, bookingId);
}

// Global function to adjust travelers
window.adjustTravelers = function(change) {
    const travelerInput = document.getElementById('travelers_count');
    let current = parseInt(travelerInput.value) || 1;
    const newValue = current + change;
    
    // Limit between 1 and 5
    if (newValue >= 1 && newValue <= 5) {
        travelerInput.value = newValue;
        
        // Update price summary
        updatePriceSummary(newValue);
    }
};

function updatePriceSummary(travelers) {
    const destinationId = document.getElementById('booking-form').dataset.destinationId;
    const destination = destinationsData.find(d => d.id == destinationId);
    
    if (!destination) return;
    
    const basePrice = destination.price;
    const totalPrice = destination.perPerson ? (basePrice * travelers) : basePrice;
    
    // Update summary display
    const totalAmount = document.getElementById('total-amount');
    const travelersSummary = document.getElementById('travelers-summary');
    
    if (totalAmount) {
        totalAmount.textContent = `$${totalPrice.toLocaleString()}`;
    }
    
    if (travelersSummary) {
        if (travelers > 1 && destination.perPerson) {
            travelersSummary.style.display = 'flex';
            travelersSummary.querySelector('span:last-child').textContent = 
                `${travelers} x $${basePrice.toLocaleString()}`;
        } else {
            travelersSummary.style.display = 'none';
        }
    }
}

function initializeBookingForm(destination, bookingId) {
    const form = document.getElementById('booking-form');
    if (!form) return;
    
    // Format card number
    const cardNumberInput = form.querySelector('.card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
            e.target.value = value.substring(0, 19);
        });
    }
    
    // Format expiry date
    const expiryInput = document.getElementById('expiry_date');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value.substring(0, 5);
        });
    }
    
    // Set date limits for DOB (must be at least 18 years old)
    const dobInput = document.getElementById('date_of_birth');
    if (dobInput) {
        const maxDate = new Date();
        maxDate.setFullYear(maxDate.getFullYear() - 18);
        dobInput.max = maxDate.toISOString().split('T')[0];
        
        const minDate = new Date();
        minDate.setFullYear(minDate.getFullYear() - 100);
        dobInput.min = minDate.toISOString().split('T')[0];
    }
    
    // Set default travel date to tomorrow
    const travelDateInput = document.getElementById('travel_date');
    if (travelDateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        travelDateInput.value = tomorrow.toISOString().split('T')[0];
        
        // Set min date to tomorrow
        travelDateInput.min = tomorrow.toISOString().split('T')[0];
        
        // Set max date to 1 year from now
        const maxDate = new Date();
        maxDate.setFullYear(maxDate.getFullYear() + 1);
        travelDateInput.max = maxDate.toISOString().split('T')[0];
    }
    
    // Form submission handler
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateBookingForm()) {
            showNotification('Please check all required fields', 'warning');
            return;
        }
        
        // Get form data - MATCHING save_booking.php field names
        const formData = {
            destinationName: destination.title,
            first_name: document.getElementById('first_name').value,
            last_name: document.getElementById('last_name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            date_of_birth: document.getElementById('date_of_birth').value,
            passport_number: document.getElementById('passport_number').value,
            travelers_count: parseInt(document.getElementById('travelers_count').value),
            travel_date: document.getElementById('travel_date').value,
            special_requests: document.getElementById('special_requests').value || '',
            cardholder_name: document.getElementById('cardholder_name').value,
            card_number: document.getElementById('card_number').value.replace(/\s/g, ''),
            expiry_date: document.getElementById('expiry_date').value,
            cvv: document.getElementById('cvv').value,
            total_price: calculateTotalPrice(destination, parseInt(document.getElementById('travelers_count').value))
        };
        
        // Show loading state
        const submitBtn = document.getElementById('submit-booking');
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Processing...';
        submitBtn.disabled = true;
        
        try {
            // Send to PHP API
            const response = await fetch('save_booking.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                showNotification(`🎉 Booking confirmed! Your booking ID: ${result.bookingId}`, 'success');
                showBookingSuccess(formData, result.bookingId);
                
                // Close modal after delay
                setTimeout(() => {
                    closeBookingModal();
                }, 3000);
            } else {
                throw new Error(result.message || 'Booking failed');
            }
            
        } catch (error) {
            console.error('Booking error:', error);
            showNotification(`❌ ${error.message || 'Unable to process booking. Please try again.'}`, 'error');
            submitBtn.innerHTML = originalContent;
            submitBtn.disabled = false;
        }
    });
}

function calculateTotalPrice(destination, travelers) {
    if (destination.perPerson) {
        return destination.price * travelers;
    }
    return destination.price;
}

function validateBookingForm() {
    const form = document.getElementById('booking-form');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    // Clear previous errors
    const errorElements = form.querySelectorAll('.form-error');
    errorElements.forEach(el => el.textContent = '');
    
    const inputs = form.querySelectorAll('.form-input, input[type="checkbox"]');
    inputs.forEach(input => {
        input.classList.remove('error');
        if (input.parentElement) {
            input.parentElement.classList.remove('error');
        }
    });
    
    // Validate each required field
    requiredFields.forEach(field => {
        const errorElement = document.getElementById(`${field.id}-error`);
        
        if (!field.value.trim() && field.type !== 'checkbox') {
            field.classList.add('error');
            if (field.parentElement) {
                field.parentElement.classList.add('error');
            }
            if (errorElement) {
                errorElement.textContent = 'This field is required';
            }
            isValid = false;
        }
        
        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                field.classList.add('error');
                if (field.parentElement) {
                    field.parentElement.classList.add('error');
                }
                if (errorElement) {
                    errorElement.textContent = 'Please enter a valid email address';
                }
                isValid = false;
            }
        }
        
        // Phone validation
        if (field.type === 'tel' && field.value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            const cleanPhone = field.value.replace(/[^\d+]/g, '');
            if (!phoneRegex.test(cleanPhone)) {
                field.classList.add('error');
                if (field.parentElement) {
                    field.parentElement.classList.add('error');
                }
                if (errorElement) {
                    errorElement.textContent = 'Please enter a valid phone number';
                }
                isValid = false;
            }
        }
        
        // Date validation
        if (field.type === 'date' && field.value) {
            const selectedDate = new Date(field.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            // For DOB, check if at least 18 years old
            if (field.id === 'date_of_birth') {
                const minDate = new Date();
                minDate.setFullYear(minDate.getFullYear() - 18);
                if (selectedDate > minDate) {
                    field.classList.add('error');
                    if (field.parentElement) {
                        field.parentElement.classList.add('error');
                    }
                    if (errorElement) {
                        errorElement.textContent = 'Must be at least 18 years old';
                    }
                    isValid = false;
                }
            }
            
            // For travel date, check if in future
            if (field.id === 'travel_date' && selectedDate <= today) {
                field.classList.add('error');
                if (field.parentElement) {
                    field.parentElement.classList.add('error');
                }
                if (errorElement) {
                    errorElement.textContent = 'Travel date must be in the future';
                }
                isValid = false;
            }
        }
        
        // Checkbox validation
        if (field.type === 'checkbox' && !field.checked) {
            field.classList.add('error');
            if (field.parentElement) {
                field.parentElement.classList.add('error');
            }
            if (errorElement) {
                errorElement.textContent = 'You must accept the terms and conditions';
            }
            isValid = false;
        }
    });
    
    return isValid;
}

function showBookingSuccess(formData, bookingId) {
    // Create success overlay
    const successOverlay = document.createElement('div');
    successOverlay.className = 'booking-success-overlay';
    
    const successCard = document.createElement('div');
    successCard.className = 'success-card';
    
    successCard.innerHTML = `
        <div class="success-header">
            <i class="fas fa-check-circle success-icon"></i>
            <h3>Booking Confirmed!</h3>
            <p class="success-subtitle">Your adventure is booked successfully</p>
        </div>
        
        <div class="success-body">
            <div class="success-details">
                <div class="detail-row">
                    <span class="detail-label">Booking ID:</span>
                    <span class="detail-value booking-id">${bookingId}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Destination:</span>
                    <span class="detail-value">${formData.destinationName}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Travel Date:</span>
                    <span class="detail-value">${formData.travel_date}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Travelers:</span>
                    <span class="detail-value">${formData.travelers_count}</span>
                </div>
                <div class="detail-row total-row">
                    <span class="detail-label">Total Amount:</span>
                    <span class="detail-value total-amount">$${formData.total_price.toFixed(2)}</span>
                </div>
            </div>
            
            <div class="success-message">
                <i class="fas fa-envelope"></i>
                <p>A confirmation email has been sent to <strong>${formData.email}</strong></p>
            </div>
            
            <div class="success-actions">
                <button class="btn btn-secondary" onclick="closeSuccessOverlay()">
                    <i class="fas fa-times me-2"></i>
                    Close
                </button>
            </div>
        </div>
        
        <div class="success-footer">
            <p class="thank-you">Thank you for choosing Vivas Trip!</p>
            <p class="contact-info">Need help? Call us at +1 254-78533</p>
        </div>
    `;
    
    successOverlay.appendChild(successCard);
    document.body.appendChild(successOverlay);
    
    // Auto-close after 10 seconds
    setTimeout(() => {
        if (document.querySelector('.booking-success-overlay')) {
            closeSuccessOverlay();
        }
    }, 10000);
}

function printBookingConfirmation() {
    window.print();
}

function closeSuccessOverlay() {
    const overlay = document.querySelector('.booking-success-overlay');
    if (overlay) {
        overlay.remove();
    }
}

function closeBookingModal() {
    const modal = document.querySelector('.booking-modal');
    if (modal) {
        modal.classList.add('fade-out');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}