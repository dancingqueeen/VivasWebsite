// Vivas Trips Map Functionality - Fully Optimized Version
class VivasMap {
    constructor() {
        this.map = null;
        this.mapInitialized = false;
        this.travelSpots = [];
        this.currentRoute = null;
        this.userLocation = null;
        this.routeLayer = null;
        this.isModalMode = false;
        this.markers = [];
        this.allMarkers = [];
        this.searchTerms = new Map();
        this.countryCache = new Map();
        this.customMarkers = new Map();
        this.startLocationMarker = null;
        this.currentLocationMarker = null;
        this.routeMarkers = [];
        this.initializationAttempts = 0;
        this.maxInitializationAttempts = 3;
        this.isLoading = false;
        this.isClearing = false; // NEW: Prevent multiple clear calls
        
        // Enhanced state management
        this.state = {
            isReady: false,
            dataLoaded: false,
            mapReady: false,
            userLocationReady: false,
            lastError: null
        };
        
        this.init();
    }

    async init() {
        console.log('🚀 Initializing Vivas Trips Enhanced Map Functionality');
        
        try {
            this.detectPageType();
            await this.setupEventListeners();
            await this.loadAllCountries();
            
            // Initialize map with retry logic
            await this.initializeMapWithRetry();
            
            this.state.isReady = true;
            console.log('✅ Vivas Map initialized successfully');
            
        } catch (error) {
            console.error('❌ Failed to initialize Vivas Map:', error);
            this.state.lastError = error;
            this.showUserMessage('Map initialization failed. Please refresh the page.', 'error');
        }
    }

    // ADD MISSING FUNCTION
    focusOnDestination(destinationName) {
        console.log('Focusing on destination:', destinationName);
        
        const destination = this.travelSpots.find(spot => spot.name === destinationName);
        if (destination) {
            this.map.setView(destination.coords, 6);
            this.updateSelectedDestination(destination);
            this.highlightDestinationMarker(destination);
            this.showUserMessage(`Focused on ${destinationName}`, 'success');
        } else {
            this.showUserMessage(`Destination "${destinationName}" not found`, 'error');
        }
    }

    async setupEventListeners() {
        return new Promise((resolve) => {
            const setupListeners = () => {
                console.log('Setting up DOM event listeners...');
                
                // Enhanced search functionality with debouncing
                this.setupSearchFunctionality();
                
                // Route planning buttons
                this.setupRoutePlanningButtons();
                
                // Destination type filter
                this.setupDestinationFilters();
                
                // Enhanced start location functionality
                this.setupStartLocationInput();
                
                // Clear all functionality - OPTIMIZED
                this.setupClearAllButton();
                
                // Panel toggle functionality
                this.setupPanelToggle();
                
                console.log('Event listeners setup complete');
                resolve();
            };

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', setupListeners);
            } else {
                setupListeners();
            }
        });
    }

    setupSearchFunctionality() {
        const searchInput = document.getElementById('mapSearch');
        const searchButton = document.getElementById('searchMapBtn');
        
        // Debounced search input handler
        let searchTimeout;
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    this.handleSearchInput(e);
                }, 300);
            });
            
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    clearTimeout(searchTimeout);
                    this.performSearch(searchInput.value);
                }
            });
            
            // Clear suggestions when input is cleared
            searchInput.addEventListener('blur', () => {
                setTimeout(() => this.hideSearchSuggestions(), 200);
            });
        }
        
        if (searchButton) {
            searchButton.addEventListener('click', () => {
                const searchInput = document.getElementById('mapSearch');
                if (searchInput) {
                    this.performSearch(searchInput.value);
                }
            });
        }
    }

    setupRoutePlanningButtons() {
        const buttons = {
            'locateMeBtn': () => this.locateUser(),
            'resetViewBtn': () => this.resetView(),
            'calculateRouteBtn': () => this.calculateRoute(),
            'clearRouteBtn': () => this.clearRoute(),
            'showAllBtn': () => this.showAllMarkers()
        };

        Object.entries(buttons).forEach(([id, handler]) => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('click', handler);
            }
        });
    }

    setupDestinationFilters() {
        const destinationType = document.getElementById('destinationType');
        if (destinationType) {
            destinationType.addEventListener('change', () => this.filterDestinationsByType());
        }
    }

    // ENHANCED START LOCATION FUNCTIONALITY
    setupStartLocationInput() {
        const startLocationInput = document.getElementById('startLocation');
        const searchStartLocationBtn = document.getElementById('searchStartLocationBtn');
        const useMyLocationBtn = document.getElementById('useMyLocationBtn');
        
        if (startLocationInput) {
            let inputTimeout;
            
            startLocationInput.addEventListener('input', (e) => {
                clearTimeout(inputTimeout);
                inputTimeout = setTimeout(() => {
                    this.handleStartLocationInput(e);
                }, 300);
            });
            
            startLocationInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    clearTimeout(inputTimeout);
                    this.geocodeAndSetStartLocation(startLocationInput.value);
                }
            });
            
            startLocationInput.addEventListener('blur', () => {
                setTimeout(() => this.hideStartLocationSuggestions(), 200);
            });
        }
        
        if (searchStartLocationBtn) {
            searchStartLocationBtn.addEventListener('click', () => {
                const startLocationInput = document.getElementById('startLocation');
                const locationName = startLocationInput?.value.trim();
                if (locationName) {
                    this.geocodeAndSetStartLocation(locationName);
                } else {
                    this.showUserMessage('Please enter a start location', 'warning');
                }
            });
        }
        
        if (useMyLocationBtn) {
            useMyLocationBtn.addEventListener('click', () => {
                this.getUserLocation();
            });
        }
    }

    // OPTIMIZED CLEAR ALL BUTTON SETUP
    setupClearAllButton() {
        const clearAllBtn = document.getElementById('clearAllBtn');
        if (clearAllBtn) {
            // Remove any existing listeners to prevent duplicates
            const newClearBtn = clearAllBtn.cloneNode(true);
            clearAllBtn.parentNode.replaceChild(newClearBtn, clearAllBtn);
            
            // Add fresh listener
            newClearBtn.addEventListener('click', () => {
                this.clearAll();
            });
        }
    }

    setupPanelToggle() {
        const closePanelBtn = document.getElementById('closePanelBtn');
        const openPanelBtn = document.getElementById('openPanelBtn');
        const mapSidebar = document.querySelector('.map-sidebar');
        const mapContainer = document.querySelector('.map-container');
        
        if (closePanelBtn && openPanelBtn && mapSidebar) {
            closePanelBtn.addEventListener('click', () => {
                mapSidebar.classList.add('collapsed');
                mapContainer.classList.add('fullscreen');
                openPanelBtn.classList.remove('hidden');
                setTimeout(() => this.map?.invalidateSize(), 300);
            });
            
            openPanelBtn.addEventListener('click', () => {
                mapSidebar.classList.remove('collapsed');
                mapContainer.classList.remove('fullscreen');
                openPanelBtn.classList.add('hidden');
                setTimeout(() => this.map?.invalidateSize(), 300);
            });
        }
    }

    detectPageType() {
        const currentPage = window.location.pathname.split('/').pop();
        this.isModalMode = currentPage !== 'maps.html';
        
        console.log(this.isModalMode ? 
            '📍 Running in modal mode' : 
            '📍 Running in full page mode (maps.html)'
        );
        
        if (this.isModalMode) {
            this.initModal();
        }
    }

    initModal() {
        const mapsNav = document.getElementById('mapsNav');
        const mapModal = document.getElementById('mapModal');
        const mapClose = document.getElementById('mapClose');

        if (!mapsNav || !mapModal) {
            console.warn('Map modal elements not found');
            return;
        }

        mapsNav.addEventListener('click', (e) => {
            e.preventDefault();
            this.openMapModal();
        });

        if (mapClose) {
            mapClose.addEventListener('click', () => {
                this.closeMapModal();
            });
        }

        mapModal.addEventListener('click', (e) => {
            if (e.target === mapModal) {
                this.closeMapModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mapModal.classList.contains('active')) {
                this.closeMapModal();
            }
        });
    }

    openMapModal() {
        const mapModal = document.getElementById('mapModal');
        if (!mapModal) return;

        mapModal.classList.add('active');
        
        // Ensure map is properly sized
        setTimeout(() => {
            if (this.map) {
                this.map.invalidateSize();
            } else {
                this.initializeMapWithRetry();
            }
        }, 300);
    }

    closeMapModal() {
        const mapModal = document.getElementById('mapModal');
        if (mapModal) {
            mapModal.classList.remove('active');
        }
    }

    async initializeMapWithRetry() {
        while (this.initializationAttempts < this.maxInitializationAttempts) {
            try {
                await this.initializeMap();
                return;
            } catch (error) {
                this.initializationAttempts++;
                console.warn(`Map initialization attempt ${this.initializationAttempts} failed:`, error);
                
                if (this.initializationAttempts >= this.maxInitializationAttempts) {
                    throw new Error(`Failed to initialize map after ${this.maxInitializationAttempts} attempts`);
                }
                
                // Wait before retry
                await new Promise(resolve => setTimeout(resolve, 1000 * this.initializationAttempts));
            }
        }
    }

    async initializeMap() {
        if (this.mapInitialized) {
            console.log('Map already initialized');
            return;
        }

        console.log('Initializing map...');
        
        return new Promise((resolve, reject) => {
            try {
                const mapElement = this.isModalMode ? 'full-map' : 'main-map';
                const mapContainer = document.getElementById(mapElement);
                
                if (!mapContainer) {
                    throw new Error(`Map container #${mapElement} not found`);
                }

                // Initialize the map with error handling
                this.map = L.map(mapElement, {
                    zoomControl: false,
                    attributionControl: true
                }).setView([20, 0], 2);

                // Add tile layer with error handling
                const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 18,
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                    errorTileUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5NYXAgVW5hdmFpbGFibGU8L3RleHQ+PC9zdmc+'
                }).addTo(this.map);

                tileLayer.on('tileerror', (error) => {
                    console.warn('Tile loading error:', error);
                });

                // Add zoom control
                L.control.zoom({ position: 'topright' }).addTo(this.map);

                this.addMapControls();
                this.mapInitialized = true;
                this.state.mapReady = true;

                console.log('Map initialized successfully');
                
                // Add markers if data is available
                if (this.travelSpots.length > 0) {
                    this.addTravelMarkers();
                }

                resolve();
                
            } catch (error) {
                console.error('Error initializing map:', error);
                reject(error);
            }
        });
    }

    // FIXED: Add missing initializeMainMap function
    initializeMainMap() {
        if (!this.mapInitialized) {
            this.initializeMapWithRetry();
        }
    }

    async loadAllCountries() {
        if (this.isLoading) return;
        
        this.isLoading = true;
        this.showLoading(true);

        try {
            console.log('🌍 Fetching countries data...');
            
            // Use multiple endpoints with CORS-friendly approach
            const endpoints = [
                'https://restcountries.com/v3.1/all?fields=name,capital,latlng,region',
                'https://restcountries.com/v2/all?fields=name,capital,latlng,region'
            ];

            let countries = [];
            let apiSuccess = false;

            for (const endpoint of endpoints) {
                try {
                    const controller = new AbortController();
                    const timeoutId = setTimeout(() => controller.abort(), 15000);
                    
                    const response = await fetch(endpoint, { 
                        signal: controller.signal,
                        mode: 'cors'
                    });
                    clearTimeout(timeoutId);
                    
                    if (response.ok) {
                        const data = await response.json();
                        countries = this.mergeCountries(countries, data);
                        apiSuccess = true;
                        console.log(`✅ Successfully loaded from ${endpoint}`);
                        break;
                    }
                } catch (error) {
                    if (error.name === 'AbortError') {
                        console.warn(`⚠️ Timeout fetching from ${endpoint}`);
                    } else {
                        console.warn(`⚠️ Failed to fetch from ${endpoint}:`, error);
                    }
                }
            }

            if (!apiSuccess) {
                console.log('Using fallback data due to API failures');
                await this.useEnhancedFallbackData();
                return;
            }

            console.log(`📊 Total countries loaded: ${countries.length}`);
            
            // Process countries
            this.travelSpots = this.countriesToTravelSpots(countries);
            this.buildSearchIndex();
            this.updateStatistics();
            
            console.log(`🗺️ Created ${this.travelSpots.length} travel destinations`);
            
            // Update UI components
            this.updateDestinationDropdown();
            
            // Add markers to map if it's initialized
            if (this.mapInitialized) {
                this.addTravelMarkers();
            }
            
            this.state.dataLoaded = true;
            
        } catch (error) {
            console.error('❌ Country data loading failed:', error);
            await this.useEnhancedFallbackData();
        } finally {
            this.isLoading = false;
            this.showLoading(false);
        }
    }

    mergeCountries(existingCountries, newCountries) {
        const merged = [...existingCountries];
        const existingCodes = new Set(existingCountries.map(c => c.cca2 || c.alpha2Code || c.name?.common));
        
        newCountries.forEach(country => {
            const code = country.cca2 || country.alpha2Code || country.name?.common;
            if (code && !existingCodes.has(code)) {
                merged.push(country);
                existingCodes.add(code);
            }
        });
        
        return merged;
    }

    countriesToTravelSpots(countries) {
        const spots = [];
        const processedCapitals = new Set();

        countries.forEach(country => {
            try {
                const capitals = this.getCountryCapitals(country);
                
                capitals.forEach(capital => {
                    const capitalKey = `${capital.name}-${country.cca2 || country.alpha2Code || country.name?.common}`;
                    
                    if (!processedCapitals.has(capitalKey) && capital.coords) {
                        const countryName = country.name?.common || country.name || 'Unknown Country';
                        const region = this.normalizeRegion(country.region);
                        
                        const spot = {
                            name: capital.name,
                            coords: capital.coords,
                            description: this.generateCountryDescription(capital.name, countryName, region, country),
                            type: this.determineDestinationType(region, country),
                            price: this.calculateCountryPrice(country),
                            rating: this.calculateCountryRating(country),
                            duration: this.calculateTripDuration(region),
                            country: countryName,
                            region: region,
                            population: country.population,
                            area: country.area,
                            currency: country.currencies ? Object.keys(country.currencies)[0] : 'USD',
                            language: country.languages ? Object.values(country.languages)[0] : 'English',
                            timezone: country.timezones ? country.timezones[0] : 'UTC',
                            flag: country.flags?.png || country.flags?.svg,
                            countryCode: country.cca2 || country.alpha2Code,
                            altSpellings: country.altSpellings || [],
                            isCapital: true
                        };
                        
                        spots.push(spot);
                        processedCapitals.add(capitalKey);
                    }
                });

                // Add major cities for large countries
                this.addMajorCities(country, spots, processedCapitals);
            } catch (error) {
                console.warn('Error processing country:', country.name, error);
            }
        });

        return spots.sort((a, b) => a.name.localeCompare(b.name));
    }

    getCountryCapitals(country) {
        const capitals = [];
        
        // Handle multiple capitals
        if (country.capital && Array.isArray(country.capital)) {
            country.capital.forEach(capitalName => {
                if (capitalName && typeof capitalName === 'string') {
                    const coords = this.getCapitalCoordinates(capitalName, country);
                    if (coords) {
                        capitals.push({
                            name: capitalName,
                            coords: coords
                        });
                    }
                }
            });
        }
        
        // Fallback to country coordinates if no capital coordinates found
        if (capitals.length === 0 && country.latlng && country.latlng.length === 2) {
            const countryName = country.name?.common || country.name || 'Unknown';
            capitals.push({
                name: countryName,
                coords: [country.latlng[0], country.latlng[1]]
            });
        }
        
        return capitals;
    }

    getCapitalCoordinates(capitalName, country) {
        const knownCapitals = {
            // Europe
            'London': [51.5074, -0.1278], 'Paris': [48.8566, 2.3522], 'Berlin': [52.5200, 13.4050],
            'Rome': [41.9028, 12.4964], 'Madrid': [40.4168, -3.7038], 'Amsterdam': [52.3676, 4.9041],
            'Brussels': [50.8503, 4.3517], 'Vienna': [48.2082, 16.3738], 'Prague': [50.0755, 14.4378],
            'Budapest': [47.4979, 19.0402], 'Warsaw': [52.2297, 21.0122], 'Lisbon': [38.7223, -9.1393],
            'Athens': [37.9838, 23.7275], 'Copenhagen': [55.6761, 12.5683], 'Stockholm': [59.3293, 18.0686],
            'Oslo': [59.9139, 10.7522], 'Helsinki': [60.1699, 24.9384], 'Dublin': [53.3498, -6.2603],
            
            // Asia
            'Tokyo': [35.6762, 139.6503], 'Beijing': [39.9042, 116.4074], 'Seoul': [37.5665, 126.9780],
            'Bangkok': [13.7563, 100.5018], 'Singapore': [1.3521, 103.8198], 'Kuala Lumpur': [3.1390, 101.6869],
            'Jakarta': [-6.2088, 106.8456], 'Manila': [14.5995, 120.9842], 'Hanoi': [21.0278, 105.8342],
            'New Delhi': [28.6139, 77.2090], 'Islamabad': [33.6844, 73.0479], 'Dhaka': [23.8103, 90.4125],
            
            // Americas
            'Washington, D.C.': [38.9072, -77.0369], 'New York': [40.7128, -74.0060], 'Ottawa': [45.4215, -75.6972],
            'Mexico City': [19.4326, -99.1332], 'Brasília': [-15.7975, -47.8919], 'Buenos Aires': [-34.6037, -58.3816],
            'Lima': [-12.0464, -77.0428], 'Santiago': [-33.4489, -70.6693], 'Bogotá': [4.7110, -74.0721],
            
            // Africa
            'Cairo': [30.0444, 31.2357], 'Nairobi': [-1.2921, 36.8219], 'Lagos': [6.5244, 3.3792],
            'Accra': [5.6037, -0.1870], 'Addis Ababa': [9.0320, 38.7469], 'Cape Town': [-33.9249, 18.4241],
            
            // Oceania
            'Canberra': [-35.2809, 149.1300], 'Sydney': [-33.8688, 151.2093], 'Wellington': [-41.2865, 174.7762]
        };

        // Return known coordinates or use country coordinates
        if (knownCapitals[capitalName]) {
            return knownCapitals[capitalName];
        } else if (country.latlng && country.latlng.length === 2) {
            return [country.latlng[0], country.latlng[1]];
        }
        
        return null;
    }

    addMajorCities(country, spots, processedCities) {
        const majorCities = {
            'United States': [
                { name: 'New York', coords: [40.7128, -74.0060] },
                { name: 'Los Angeles', coords: [34.0522, -118.2437] },
                { name: 'Chicago', coords: [41.8781, -87.6298] },
                { name: 'Miami', coords: [25.7617, -80.1918] }
            ],
            'China': [
                { name: 'Shanghai', coords: [31.2304, 121.4737] },
                { name: 'Hong Kong', coords: [22.3193, 114.1694] }
            ],
            'India': [
                { name: 'Mumbai', coords: [19.0760, 72.8777] },
                { name: 'Bangalore', coords: [12.9716, 77.5946] }
            ],
            'Australia': [
                { name: 'Sydney', coords: [-33.8688, 151.2093] },
                { name: 'Melbourne', coords: [-37.8136, 144.9631] }
            ]
        };

        const countryName = country.name?.common || country.name;
        if (majorCities[countryName]) {
            majorCities[countryName].forEach(city => {
                const cityKey = `${city.name}-${country.cca2 || country.alpha2Code}`;
                if (!processedCities.has(cityKey)) {
                    const region = this.normalizeRegion(country.region);
                    spots.push({
                        name: city.name,
                        coords: city.coords,
                        description: `Explore ${city.name}, a vibrant city in ${countryName}. Experience local culture, cuisine, and attractions.`,
                        type: 'urban',
                        price: this.calculateCountryPrice(country),
                        rating: this.calculateCountryRating(country),
                        duration: this.calculateTripDuration(region),
                        country: countryName,
                        region: region,
                        population: country.population,
                        area: country.area,
                        currency: country.currencies ? Object.keys(country.currencies)[0] : 'USD',
                        language: country.languages ? Object.values(country.languages)[0] : 'English',
                        timezone: country.timezones ? country.timezones[0] : 'UTC',
                        flag: country.flags?.png || country.flags?.svg,
                        countryCode: country.cca2 || country.alpha2Code,
                        isCapital: false
                    });
                    processedCities.add(cityKey);
                }
            });
        }
    }

    generateCountryDescription(capital, countryName, region, country) {
        const descriptors = {
            'Europe': ['historic', 'cultural', 'architectural', 'charming'],
            'Asia': ['vibrant', 'ancient', 'diverse', 'colorful'],
            'Africa': ['exotic', 'wild', 'colorful', 'authentic'],
            'North America': ['cosmopolitan', 'scenic', 'diverse', 'modern'],
            'South America': ['passionate', 'scenic', 'rhythmic', 'vibrant'],
            'Oceania': ['picturesque', 'adventurous', 'stunning', 'serene']
        };

        const regionDesc = descriptors[region] || ['beautiful', 'fascinating', 'unique'];
        const desc = regionDesc[Math.floor(Math.random() * regionDesc.length)];
        
        return `Discover ${capital}, the ${desc} capital of ${countryName}. Experience rich culture and explore this ${region.toLowerCase()} gem. Perfect for travelers seeking authentic experiences.`;
    }

    determineDestinationType(region, country) {
        const typesByRegion = {
            'Europe': ['cultural', 'historical', 'urban', 'romantic'],
            'Asia': ['urban', 'cultural', 'historical', 'spiritual'],
            'Africa': ['adventure', 'nature', 'cultural', 'wildlife'],
            'North America': ['urban', 'nature', 'adventure', 'entertainment'],
            'South America': ['adventure', 'nature', 'cultural', 'festival'],
            'Oceania': ['nature', 'adventure', 'beach', 'marine']
        };

        const availableTypes = typesByRegion[region] || ['cultural', 'urban'];
        return availableTypes[Math.floor(Math.random() * availableTypes.length)];
    }

    calculateCountryPrice(country) {
        const regionBasePrices = {
            'Europe': { min: 120, max: 200 },
            'North America': { min: 140, max: 220 },
            'Asia': { min: 80, max: 150 },
            'Africa': { min: 60, max: 120 },
            'South America': { min: 70, max: 130 },
            'Oceania': { min: 150, max: 250 }
        };

        const base = regionBasePrices[this.normalizeRegion(country.region)] || { min: 90, max: 160 };
        const basePrice = base.min + (Math.random() * (base.max - base.min));
        const finalPrice = Math.round(basePrice * (0.9 + Math.random() * 0.3));
        
        return `$${finalPrice}`;
    }

    calculateCountryRating(country) {
        const regionBaseRatings = {
            'Europe': 4.3, 'North America': 4.2, 'Asia': 4.1,
            'Africa': 3.8, 'South America': 4.0, 'Oceania': 4.4
        };

        const baseRating = regionBaseRatings[this.normalizeRegion(country.region)] || 4.0;
        const randomVariation = (Math.random() * 0.4) - 0.2;
        const finalRating = baseRating + randomVariation;
        return parseFloat(Math.max(3.5, Math.min(5.0, finalRating)).toFixed(1));
    }

    calculateTripDuration(region) {
        const baseDurations = {
            'Europe': ['4 days, 3 nights', '5 days, 4 nights', '7 days, 6 nights'],
            'Asia': ['7 days, 6 nights', '10 days, 9 nights', '14 days, 13 nights'],
            'Africa': ['8 days, 7 nights', '12 days, 11 nights', '15 days, 14 nights'],
            'North America': ['5 days, 4 nights', '7 days, 6 nights', '10 days, 9 nights'],
            'South America': ['6 days, 5 nights', '9 days, 8 nights', '12 days, 11 nights'],
            'Oceania': ['10 days, 9 nights', '14 days, 13 nights', '18 days, 17 nights']
        };

        const durations = baseDurations[region] || ['5 days, 4 nights', '7 days, 6 nights'];
        return durations[Math.floor(Math.random() * durations.length)];
    }

    normalizeRegion(region) {
        const regionMap = {
            'Europe': 'Europe', 'Americas': 'North America', 'Asia': 'Asia',
            'Africa': 'Africa', 'Oceania': 'Oceania', 'Antarctic': 'Antarctica',
            'South America': 'South America', 'North America': 'North America',
            'Central America': 'North America', 'Caribbean': 'North America'
        };
        return regionMap[region] || region;
    }

    buildSearchIndex() {
        this.searchTerms.clear();
        
        this.travelSpots.forEach(spot => {
            // Add all searchable terms
            const terms = [
                spot.name.toLowerCase(),
                spot.country.toLowerCase(),
                spot.region.toLowerCase(),
                spot.type.toLowerCase(),
                ...(spot.altSpellings || []).map(alt => alt.toLowerCase()),
                ...(spot.countryCode ? [spot.countryCode.toLowerCase()] : [])
            ];

            terms.forEach(term => {
                if (term && term.length >= 2) {
                    this.addSearchTerm(term, spot);
                }
            });
            
            // Add alternative names
            this.addAlternativeNames(spot);
        });
        
        console.log(`🔍 Built search index with ${this.searchTerms.size} terms`);
    }

    addSearchTerm(term, spot) {
        if (!this.searchTerms.has(term)) {
            this.searchTerms.set(term, []);
        }
        
        // Avoid duplicates
        const existing = this.searchTerms.get(term);
        if (!existing.some(s => s.name === spot.name && s.country === spot.country)) {
            existing.push(spot);
        }
    }

    addAlternativeNames(spot) {
        const capitalAliases = {
            "Washington": ["washington dc", "dc", "washington d.c."],
            "London": ["london uk", "london england"],
            "Paris": ["paris france"],
            "Tokyo": ["tokyo japan"],
            "Beijing": ["beijing china", "peking"]
        };

        if (capitalAliases[spot.name]) {
            capitalAliases[spot.name].forEach(alias => {
                this.addSearchTerm(alias.toLowerCase(), spot);
            });
        }
    }

    // ENHANCED SEARCH FUNCTIONALITY
    handleSearchInput(event) {
        const query = event.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            this.hideSearchSuggestions();
            return;
        }
        
        const suggestions = this.getSearchSuggestions(query);
        this.showSearchSuggestions(suggestions);
    }

    async performSearch(searchQuery) {
        if (!this.state.mapReady || !this.state.dataLoaded) {
            this.showUserMessage('Map is still loading. Please wait...', 'warning');
            return;
        }
        
        const query = searchQuery.trim();
        if (!query) {
            this.showUserMessage('Please enter a destination to search for', 'warning');
            return;
        }

        this.showUserMessage(`Searching for "${query}"...`, 'info');

        try {
            // Try multiple search strategies
            let results = [];
            
            // 1. Direct search in our database
            results = this.searchInDatabase(query);
            
            // 2. If no results, try geocoding for any location
            if (results.length === 0) {
                const geocodedResult = await this.searchViaGeocoding(query);
                if (geocodedResult) {
                    results = [geocodedResult];
                }
            }
            
            // Process results
            if (results.length > 0) {
                this.handleSearchResults(results, query);
            } else {
                this.showNoResultsMessage(query);
            }
        } catch (error) {
            console.error('Search error:', error);
            this.showUserMessage('Search failed. Please try again.', 'error');
        }
    }

    searchInDatabase(query) {
        const results = [];
        const queryLower = query.toLowerCase();
        
        // Direct matches
        if (this.searchTerms.has(queryLower)) {
            results.push(...this.searchTerms.get(queryLower));
        }
        
        // Partial matches
        for (let [term, destinations] of this.searchTerms) {
            if (term.includes(queryLower) || queryLower.includes(term)) {
                destinations.forEach(dest => {
                    if (!results.some(r => r.name === dest.name && r.country === dest.country)) {
                        results.push(dest);
                    }
                });
            }
        }
        
        // Remove duplicates
        return this.removeDuplicates(results);
    }

    async searchViaGeocoding(query) {
        try {
            const coords = await this.geocodeLocation(query);
            if (coords) {
                return {
                    name: query,
                    coords: coords,
                    country: 'Unknown',
                    region: 'Unknown',
                    type: 'custom',
                    description: `Custom location: ${query}`,
                    price: '$100',
                    rating: 4.0,
                    duration: 'Custom duration'
                };
            }
        } catch (error) {
            console.warn('Geocoding failed for:', query, error);
        }
        return null;
    }

    getSearchSuggestions(query) {
        const suggestions = new Set();
        const maxSuggestions = 5;
        
        // Direct matches
        for (let [term, destinations] of this.searchTerms) {
            if (term.startsWith(query)) {
                destinations.forEach(dest => {
                    suggestions.add(`${dest.name}, ${dest.country}`);
                });
                if (suggestions.size >= maxSuggestions) break;
            }
        }
        
        // Partial matches
        if (suggestions.size < maxSuggestions) {
            for (let [term, destinations] of this.searchTerms) {
                if (term.includes(query)) {
                    destinations.forEach(dest => {
                        suggestions.add(`${dest.name}, ${dest.country}`);
                    });
                    if (suggestions.size >= maxSuggestions) break;
                }
            }
        }
        
        return Array.from(suggestions).slice(0, maxSuggestions);
    }

    showSearchSuggestions(suggestions) {
        this.hideSearchSuggestions();
        
        if (suggestions.length === 0) return;
        
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.id = 'searchSuggestions';
        suggestionsDiv.className = 'search-suggestions';
        
        suggestions.forEach(suggestion => {
            const suggestionDiv = document.createElement('div');
            suggestionDiv.className = 'search-suggestion';
            suggestionDiv.textContent = suggestion;
            suggestionDiv.addEventListener('click', () => {
                const searchInput = document.getElementById('mapSearch');
                if (searchInput) {
                    searchInput.value = suggestion.split(',')[0];
                    this.performSearch(suggestion.split(',')[0]);
                }
                this.hideSearchSuggestions();
            });
            suggestionsDiv.appendChild(suggestionDiv);
        });
        
        const searchContainer = document.querySelector('.search-box') || document.querySelector('.map-controls');
        if (searchContainer) {
            searchContainer.style.position = 'relative';
            searchContainer.appendChild(suggestionsDiv);
        }
    }

    hideSearchSuggestions() {
        const existing = document.getElementById('searchSuggestions');
        if (existing) {
            existing.remove();
        }
    }

    removeDuplicates(destinations) {
        const seen = new Set();
        return destinations.filter(dest => {
            const key = `${dest.name}-${dest.country}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    }

    handleSearchResults(results, originalQuery) {
        if (results.length === 1) {
            this.handleSingleResult(results[0], originalQuery);
        } else if (results.length > 1) {
            this.handleMultipleResults(results, originalQuery);
        }
    }

    handleSingleResult(destination, originalQuery) {
        console.log('✅ Found destination:', destination.name);
        
        // Center map on destination
        this.map.setView(destination.coords, 6);
        
        // Update UI
        this.updateSelectedDestination(destination);
        
        // Try to open marker popup
        this.highlightDestinationMarker(destination);
        
        // Update search input
        const searchInput = document.getElementById('mapSearch');
        if (searchInput) {
            searchInput.value = destination.name;
        }
        
        this.showUserMessage(`Found: ${destination.name}, ${destination.country}`, 'success');
    }

    handleMultipleResults(results, originalQuery) {
        const topResults = results.slice(0, 3);
        const resultList = topResults.map(r => `${r.name}, ${r.country}`).join('; ');
        
        this.showUserMessage(
            `Multiple matches for "${originalQuery}". Showing: ${resultList}${results.length > 3 ? ` and ${results.length - 3} more...` : ''}`,
            'info'
        );
        
        // Focus on first result
        this.handleSingleResult(topResults[0], originalQuery);
    }

    highlightDestinationMarker(destination) {
        let foundMarker = false;
        
        this.markers.forEach(marker => {
            const markerLatLng = marker.getLatLng();
            const destLatLng = L.latLng(destination.coords[0], destination.coords[1]);
            
            if (markerLatLng.distanceTo(destLatLng) < 1000) { // Within 1km
                marker.openPopup();
                foundMarker = true;
            }
        });
        
        if (!foundMarker) {
            // Add temporary marker for custom locations
            this.addCustomDestinationMarker(destination);
        }
    }

    addCustomDestinationMarker(destination) {
        const customIcon = L.divIcon({
            className: 'custom-marker custom-location',
            html: '<div style="background-color: #e74c3c; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>',
            iconSize: [20, 20],
            iconAnchor: [10, 10]
        });

        const marker = L.marker(destination.coords, {icon: customIcon})
            .addTo(this.map)
            .bindPopup(`
                <div style="min-width: 250px;">
                    <h4>${destination.name}</h4>
                    <p>${destination.description}</p>
                </div>
            `)
            .openPopup();

        // Store reference to remove later if needed
        if (!this.customMarkers.has('customDestination')) {
            this.customMarkers.set('customDestination', []);
        }
        this.customMarkers.get('customDestination').push(marker);
    }

    showNoResultsMessage(query) {
        const suggestions = this.getPopularDestinations(3);
        this.showUserMessage(
            `No destination found for "${query}". Try: ${suggestions.join(', ')}`,
            'error'
        );
    }

    getPopularDestinations(count) {
        return this.travelSpots
            .sort((a, b) => b.rating - a.rating)
            .slice(0, count)
            .map(spot => spot.name);
    }

    // START LOCATION FUNCTIONALITY
    handleStartLocationInput(event) {
        const query = event.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            this.hideStartLocationSuggestions();
            return;
        }
        
        const suggestions = this.getStartLocationSuggestions(query);
        this.showStartLocationSuggestions(suggestions);
    }

    getStartLocationSuggestions(query) {
        const suggestions = new Set();
        const maxSuggestions = 5;
        
        // Search database
        for (let [term, destinations] of this.searchTerms) {
            if (term.startsWith(query)) {
                destinations.forEach(dest => {
                    suggestions.add(`${dest.name}, ${dest.country}`);
                });
                if (suggestions.size >= maxSuggestions) break;
            }
        }
        
        return Array.from(suggestions).slice(0, maxSuggestions);
    }

    showStartLocationSuggestions(suggestions) {
        this.hideStartLocationSuggestions();
        
        if (suggestions.length === 0) return;
        
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.id = 'startLocationSuggestions';
        suggestionsDiv.className = 'search-suggestions';
        
        suggestions.forEach(suggestion => {
            const suggestionDiv = document.createElement('div');
            suggestionDiv.className = 'search-suggestion';
            suggestionDiv.textContent = suggestion;
            suggestionDiv.addEventListener('click', () => {
                const startLocationInput = document.getElementById('startLocation');
                if (startLocationInput) {
                    startLocationInput.value = suggestion;
                    this.geocodeAndSetStartLocation(suggestion);
                }
                this.hideStartLocationSuggestions();
            });
            suggestionsDiv.appendChild(suggestionDiv);
        });
        
        const startLocationGroup = document.querySelector('.route-input-group');
        if (startLocationGroup) {
            startLocationGroup.style.position = 'relative';
            startLocationGroup.appendChild(suggestionsDiv);
        }
    }

    hideStartLocationSuggestions() {
        const existing = document.getElementById('startLocationSuggestions');
        if (existing) {
            existing.remove();
        }
    }

    async geocodeAndSetStartLocation(locationName) {
        if (!locationName || locationName.trim() === '') {
            this.showUserMessage('Please enter a start location', 'warning');
            return;
        }

        this.showUserMessage(`Searching for "${locationName}"...`, 'info');

        try {
            const coords = await this.geocodeLocation(locationName);
            if (coords) {
                this.userLocation = coords;
                this.addStartLocationMarker(coords[0], coords[1], locationName);
                
                const startLocationInput = document.getElementById('startLocation');
                if (startLocationInput) {
                    startLocationInput.value = locationName;
                }
                
                this.showUserMessage(`Start location set to: ${locationName}`, 'success');
                this.map.setView(coords, 10);
                this.hideStartLocationSuggestions();
            } else {
                this.showUserMessage(`Could not find location: "${locationName}"`, 'error');
            }
        } catch (error) {
            console.error('Error geocoding start location:', error);
            this.showUserMessage('Error searching for location. Please try again.', 'error');
        }
    }

    addStartLocationMarker(lat, lng, locationName) {
        // Remove existing start location marker
        if (this.startLocationMarker) {
            this.map.removeLayer(this.startLocationMarker);
        }

        const startLocationIcon = L.divIcon({
            className: 'start-location-marker',
            html: '<div style="background-color: #27ae60; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>',
            iconSize: [16, 16],
            iconAnchor: [8, 8]
        });

        this.startLocationMarker = L.marker([lat, lng], {icon: startLocationIcon})
            .addTo(this.map)
            .bindPopup(`<b>Start Location: ${locationName}</b>`);
            
        this.customMarkers.set('startLocation', this.startLocationMarker);
    }

    // GEOLOCATION FUNCTIONALITY
    async locateUser() {
        if (!navigator.geolocation) {
            this.showUserMessage('Geolocation is not supported by your browser', 'error');
            return;
        }

        this.showUserMessage('Getting your location...', 'info');

        return new Promise((resolve) => {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    this.userLocation = [lat, lng];
                    
                    // Use coordinates directly instead of reverse geocoding to avoid CORS
                    const locationName = 'My Current Location';
                    
                    const startLocationInput = document.getElementById('startLocation');
                    if (startLocationInput) {
                        startLocationInput.value = locationName;
                    }
                    
                    this.addCurrentLocationMarker(lat, lng, locationName);
                    this.showUserMessage('Location found!', 'success');
                    resolve();
                },
                (error) => {
                    console.error('Error getting location:', error);
                    let errorMessage = 'Unable to get your location. ';
                    
                    switch(error.code) {
                        case error.PERMISSION_DENIED:
                            errorMessage += 'Please enable location permissions in your browser.';
                            break;
                        case error.POSITION_UNAVAILABLE:
                            errorMessage += 'Location information is unavailable.';
                            break;
                        case error.TIMEOUT:
                            errorMessage += 'Location request timed out.';
                            break;
                        default:
                            errorMessage += 'Please enter it manually.';
                    }
                    
                    this.showUserMessage(errorMessage, 'error');
                    resolve();
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 60000
                }
            );
        });
    }

    getUserLocation() {
        return this.locateUser();
    }

    addCurrentLocationMarker(lat, lng, locationName) {
        if (this.currentLocationMarker) {
            this.map.removeLayer(this.currentLocationMarker);
        }

        const currentLocationIcon = L.divIcon({
            className: 'current-location-marker',
            html: '<div style="background-color: #3498db; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>',
            iconSize: [16, 16],
            iconAnchor: [8, 8]
        });

        this.currentLocationMarker = L.marker([lat, lng], {icon: currentLocationIcon})
            .addTo(this.map)
            .bindPopup(`<b>Your Current Location: ${locationName}</b>`)
            .openPopup();

        this.map.setView([lat, lng], 10);
        this.customMarkers.set('currentLocation', this.currentLocationMarker);
    }

    // ROUTE CALCULATION - RESTORED
    async calculateRoute() {
        const startLocation = document.getElementById('startLocation')?.value;
        const destinationName = document.getElementById('destination')?.value;

        if (!startLocation || !destinationName) {
            this.showUserMessage('Please enter both start location and destination', 'warning');
            return;
        }

        const destination = this.travelSpots.find(spot => spot.name === destinationName);
        if (!destination) {
            this.showUserMessage('Destination not found', 'error');
            return;
        }

        this.showUserMessage('Calculating route...', 'info');

        try {
            let startCoords = this.userLocation;
            
            if (!startCoords) {
                startCoords = await this.geocodeLocation(startLocation);
                if (startCoords) {
                    this.userLocation = startCoords;
                } else {
                    this.showUserMessage('Could not find start location. Please use "My Location" or enter a valid city.', 'error');
                    return;
                }
            }

            this.drawRoute(startCoords, destination.coords, destination);
            
        } catch (error) {
            console.error('Route calculation error:', error);
            this.showUserMessage('Error calculating route. Please try again.', 'error');
        }
    }

    drawRoute(startCoords, endCoords, destination) {
        this.clearRoute();

        // Create route line
        const routePoints = this.calculateCurvedRoute(startCoords, endCoords);
        
        this.routeLayer = L.polyline(routePoints, {
            color: '#1a2a6c',
            weight: 4,
            opacity: 0.7,
            dashArray: '10, 5'
        }).addTo(this.map);

        // Add markers
        const startIcon = L.divIcon({
            className: 'route-start-marker',
            html: '<div style="background-color: #27ae60; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>',
            iconSize: [12, 12],
            iconAnchor: [6, 6]
        });

        const endIcon = L.divIcon({
            className: 'route-end-marker',
            html: '<div style="background-color: #e74c3c; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>',
            iconSize: [12, 12],
            iconAnchor: [6, 6]
        });

        const startMarker = L.marker(startCoords, {icon: startIcon})
            .addTo(this.map)
            .bindPopup('<b>Start Location</b>');

        const endMarker = L.marker(endCoords, {icon: endIcon})
            .addTo(this.map)
            .bindPopup(`<b>Destination: ${destination.name}</b>`);

        this.routeMarkers.push(startMarker, endMarker);

        // Fit bounds to show entire route
        const bounds = L.latLngBounds([startCoords, endCoords]);
        this.map.fitBounds(bounds, { padding: [50, 50] });

        const distance = this.calculateDistance(startCoords, endCoords);
        this.showRouteInfo(distance, destination);
    }

    calculateCurvedRoute(startCoords, endCoords) {
        const points = [startCoords];
        const midLat = (startCoords[0] + endCoords[0]) / 2;
        const midLng = (startCoords[1] + endCoords[1]) / 2;
        const curveFactor = 0.3;
        const curveLat = midLat + (endCoords[0] - startCoords[0]) * curveFactor;
        const curveLng = midLng + (endCoords[1] - startCoords[1]) * curveFactor;
        points.push([curveLat, curveLng], endCoords);
        return points;
    }

    calculateDistance(coords1, coords2) {
        const [lat1, lon1] = coords1;
        const [lat2, lon2] = coords2;
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }

    showRouteInfo(distance, destination) {
        const routeInfo = document.getElementById('routeInfo');
        const routeDetails = document.getElementById('routeDetails');
        
        if (routeInfo && routeDetails) {
            routeDetails.innerHTML = `
                <div><strong>Destination:</strong> ${destination.name}, ${destination.country}</div>
                <div><strong>Distance:</strong> ${distance.toFixed(0)} km</div>
                <div><strong>Flight Time:</strong> ${this.calculateFlightTime(distance)}</div>
                <div><strong>Package:</strong> ${destination.price}</div>
                <div><strong>Duration:</strong> ${destination.duration}</div>
            `;
            
            routeInfo.style.display = 'block';
            routeInfo.classList.remove('hidden');
            this.showUserMessage(`Route to ${destination.name} calculated!`, 'success');
        }
    }

    calculateFlightTime(distance) {
        const hours = distance / 900;
        return hours < 1 ? '< 1 hour' : hours < 2 ? '~1 hour' : `~${Math.round(hours)} hours`;
    }

    clearRoute() {
        if (this.routeLayer) {
            this.map.removeLayer(this.routeLayer);
            this.routeLayer = null;
        }
        
        this.routeMarkers.forEach(marker => {
            if (marker && this.map.hasLayer(marker)) {
                this.map.removeLayer(marker);
            }
        });
        this.routeMarkers = [];
        
        const routeInfo = document.getElementById('routeInfo');
        if (routeInfo) {
            routeInfo.style.display = 'none';
            routeInfo.classList.add('hidden');
        }
    }

    // MARKER MANAGEMENT - OPTIMIZED CLEARING
    addTravelMarkers() {
        if (!this.map || !this.travelSpots.length) {
            console.log('Map not ready or no travel spots available');
            return;
        }

        this.clearMarkers();

        this.travelSpots.forEach(spot => {
            try {
                const customIcon = L.divIcon({
                    className: `custom-marker ${spot.type}`,
                    html: `<div style="background-color: ${this.getMarkerColor(spot.type)}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>`,
                    iconSize: [20, 20],
                    iconAnchor: [10, 10]
                });

                const marker = L.marker(spot.coords, {icon: customIcon})
                    .addTo(this.map)
                    .bindPopup(this.createPopupContent(spot));
                
                marker.on('click', () => {
                    this.map.setView(spot.coords, 6);
                    this.updateSelectedDestination(spot);
                });

                this.markers.push(marker);
                this.allMarkers.push(marker);
            } catch (error) {
                console.warn('Error adding marker for:', spot.name, error);
            }
        });
        
        console.log(`📍 Added ${this.markers.length} markers to map`);
    }

    clearMarkers() {
        if (this.map) {
            // Remove only travel destination markers, not custom markers
            this.markers.forEach(marker => {
                if (this.map.hasLayer(marker)) {
                    this.map.removeLayer(marker);
                }
            });
        }
        this.markers = [];
    }

    clearAllMarkers() {
        console.log('Clearing ALL markers from map...');
        
        // Clear travel markers
        this.clearMarkers();
        
        // Clear route
        this.clearRoute();
        
        // Clear custom markers
        this.customMarkers.forEach((markers, key) => {
            if (Array.isArray(markers)) {
                markers.forEach(marker => {
                    if (marker && this.map.hasLayer(marker)) {
                        this.map.removeLayer(marker);
                    }
                });
            } else if (markers && this.map.hasLayer(markers)) {
                this.map.removeLayer(markers);
            }
        });
        this.customMarkers.clear();
        
        // Clear individual marker references
        this.startLocationMarker = null;
        this.currentLocationMarker = null;
        
        console.log('✅ Cleared ALL markers from map');
    }

    // UTILITY METHODS
    async geocodeLocation(locationName) {
        try {
            const targetUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationName)}&limit=1`;
            
            const response = await fetch(targetUrl);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (data && data.length > 0) {
                return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
            }
            return null;
        } catch (error) {
            console.error('Geocoding error:', error);
            return this.getFallbackCoordinates(locationName);
        }
    }

    getFallbackCoordinates(locationName) {
        const fallbackCities = {
            'new york': [40.7128, -74.0060],
            'london': [51.5074, -0.1278],
            'paris': [48.8566, 2.3522],
            'tokyo': [35.6762, 139.6503],
            'sydney': [-33.8688, 151.2093],
            'dubai': [25.2048, 55.2708],
            'singapore': [1.3521, 103.8198],
            'chicago': [41.8781, -87.6298],
            'los angeles': [34.0522, -118.2437],
            'miami': [25.7617, -80.1918]
        };

        const normalizedQuery = locationName.toLowerCase();
        for (const [city, coords] of Object.entries(fallbackCities)) {
            if (normalizedQuery.includes(city)) {
                return coords;
            }
        }

        // Default fallback
        return [20, 0];
    }

    getMarkerColor(type) {
        const colors = {
            historical: '#e74c3c', nature: '#27ae60', urban: '#3498db',
            cultural: '#713d3d', beach: '#f39c12', adventure: '#8e44ad',
        };
        return colors[type] || '#1a2a6c';
    }

    createPopupContent(spot) {
        const stars = this.generateStarRating(spot.rating);
        
        return `
            <div style="min-width: 250px; font-family: 'Poppins', sans-serif;">
                <h4 style="margin: 0 0 8px 0; color: #1a2a6c;">${spot.name}</h4>
                <div style="color: #666; font-size: 0.8rem; margin-bottom: 8px;">
                    ${spot.country} • ${spot.region}
                </div>
                <div style="margin: 0 0 12px 0; color: #666; font-size: 0.9rem; line-height: 1.4;">${spot.description}</div>
                
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <div style="color: #e74c3c; font-weight: bold;">${spot.price}</div>
                    <div style="color: #f39c12;">${stars}</div>
                </div>
                
                <div style="margin-bottom: 10px; font-size: 0.8rem; color: #666;">
                    <i class="fa fa-clock-o"></i> ${spot.duration}
                </div>
            </div>
        `;
    }

    generateStarRating(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
        
        let stars = '';
        for (let i = 0; i < fullStars; i++) stars += '<i class="fa fa-star" style="color: #f39c12;"></i>';
        if (halfStar) stars += '<i class="fa fa-star-half-o" style="color: #f39c12;"></i>';
        for (let i = 0; i < emptyStars; i++) stars += '<i class="fa fa-star-o" style="color: #f39c12;"></i>';
        return stars;
    }

    // Enhanced destination info update
    updateSelectedDestination(spot) {
        const destinationInfo = document.getElementById('destinationInfo');
        if (!destinationInfo) {
            console.warn('Destination info element not found');
            return;
        }
        
        const stars = this.generateStarRating(spot.rating);
        
        destinationInfo.innerHTML = `
            <div class="destination-details">
                <h6 class="destination-title">${spot.name}, ${spot.country}</h6>
                <p class="destination-description">${spot.description}</p>
                <div class="destination-meta d-flex justify-content-between">
                    <span><strong>Price:</strong> ${spot.price}</span>
                    <span><strong>Rating:</strong> ${stars}</span>
                </div>
                <div class="destination-meta d-flex justify-content-between mt-2">
                    <span><strong>Duration:</strong> ${spot.duration}</span>
                    <span><strong>Type:</strong> <span class="badge bg-primary">${spot.type}</span></span>
                </div>
                <div class="mt-3">
                </div>
            </div>
        `;
        
        // Make sure it's visible
        destinationInfo.style.display = 'block';
        destinationInfo.classList.remove('hidden');
        
        console.log('✅ Destination info updated:', spot.name);
    }

    // Enhanced setAsDestination function
    setAsDestination(destinationName) {
        console.log('Setting destination:', destinationName);
        
        const destinationSelect = document.getElementById('destination');
        if (destinationSelect) {
            // Find the option that matches the destination name
            for (let i = 0; i < destinationSelect.options.length; i++) {
                if (destinationSelect.options[i].value === destinationName) {
                    destinationSelect.selectedIndex = i;
                    break;
                }
            }
        }
        
        this.showUserMessage(`Destination "${destinationName}" selected!`, 'success');
        
        // Scroll to route planning section
        const routePanel = document.querySelector('.route-planning-section');
        if (routePanel) {
            routePanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        console.log('✅ Destination set:', destinationName);
    }

    // UI MANAGEMENT
    showUserMessage(message, type) {
        // Remove existing message
        const existingMessage = document.getElementById('searchMessage');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.id = 'searchMessage';
        messageDiv.className = `search-message search-message-${type}`;
        messageDiv.innerHTML = message;
        
        // Add to search box or map controls
        const searchBox = document.querySelector('.search-box') || document.querySelector('.map-controls');
        if (searchBox) {
            searchBox.appendChild(messageDiv);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 5000);
        }
    }

    showLoading(show) {
        const loadingElement = document.getElementById('mapLoading');
        if (loadingElement) {
            loadingElement.style.display = show ? 'block' : 'none';
            if (show) {
                loadingElement.innerHTML = `
                    <div class="loading-spinner">
                        <i class="fa fa-globe fa-spin"></i>
                        <div>Loading destinations worldwide...</div>
                    </div>
                `;
            }
        }
    }

    updateStatistics() {
        const elements = {
            'totalDestinations': this.travelSpots.length,
            'totalRegions': new Set(this.travelSpots.map(spot => spot.region)).size,
            'totalCountries': new Set(this.travelSpots.map(spot => spot.country)).size
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value.toLocaleString();
            }
        });
    }

    updateDestinationDropdown() {
        const destinationSelect = document.getElementById('destination');
        if (!destinationSelect) {
            console.warn('Destination dropdown not found');
            return;
        }
        
        // Clear existing options (keep the first one)
        while (destinationSelect.options.length > 1) {
            destinationSelect.remove(1);
        }
        
        const sortedSpots = this.travelSpots.sort((a, b) => a.name.localeCompare(b.name));
        
        sortedSpots.forEach(spot => {
            const option = new Option(`${spot.name}, ${spot.country}`, spot.name);
            option.setAttribute('data-type', spot.type);
            destinationSelect.add(option);
        });

        console.log(`✅ Updated dropdown with ${this.travelSpots.length} destinations`);
    }

    filterDestinationsByType() {
        const typeFilter = document.getElementById('destinationType')?.value;
        const destinationSelect = document.getElementById('destination');
        if (!destinationSelect || !typeFilter) return;
        
        while (destinationSelect.options.length > 1) {
            destinationSelect.remove(1);
        }
        
        this.travelSpots.forEach(spot => {
            if (typeFilter === 'all' || spot.type === typeFilter) {
                const option = new Option(`${spot.name}, ${spot.country}`, spot.name);
                option.setAttribute('data-type', spot.type);
                destinationSelect.add(option);
            }
        });
    }

    showAllMarkers() {
        this.clearMarkers();
        this.addTravelMarkers();
        this.map.setView([20, 0], 2);
        this.showUserMessage('Showing all destinations', 'success');
    }

    resetView() {
        if (this.map) {
            this.map.setView([20, 0], 2);
            this.showUserMessage('Map view reset', 'info');
        }
    }

    // OPTIMIZED CLEAR ALL FUNCTIONALITY - FIXED DOUBLE EXECUTION
    clearAll() {
        // Prevent multiple simultaneous clear operations
        if (this.isClearing) {
            console.log('⚠️ Clear operation already in progress, skipping...');
            return;
        }
        
        console.log('🗑️ Clearing ALL markers and map elements...');
        this.isClearing = true;
        
        const clearAllBtn = document.getElementById('clearAllBtn');
        const originalText = clearAllBtn?.innerHTML;
        
        if (clearAllBtn) {
            clearAllBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Clearing...';
            clearAllBtn.disabled = true;
        }
        
        // Use microtask for immediate execution
        Promise.resolve().then(() => {
            // Batch operations for better performance
            this.performBatchClear();
            
            // Show clean state immediately
            this.showCleanMapStatus();
            
            // Restore button state quickly
            setTimeout(() => {
                if (clearAllBtn) {
                    clearAllBtn.innerHTML = originalText;
                    clearAllBtn.disabled = false;
                }
                this.showUserMessage('✓ All markers cleared! Map is now clean.', 'success');
                this.isClearing = false;
            }, 150); // Reduced to 150ms for faster response
        });
    }

    // NEW: Optimized batch clearing
    performBatchClear() {
        // Clear route first (fastest operation)
        this.clearRoute();
        
        // Batch remove all markers at once
        this.batchRemoveMarkers();
        
        // Reset state
        this.userLocation = null;
        this.clearAllInputs();
        this.resetView();
    }

    // NEW: Optimized marker removal
    batchRemoveMarkers() {
        console.log('🔄 Batch removing markers...');
        
        // Remove all markers in batches for better performance
        const batchSize = 50;
        const allMarkersToRemove = [
            ...this.markers,
            ...this.routeMarkers,
            this.startLocationMarker,
            this.currentLocationMarker
        ].filter(marker => marker !== null && marker !== undefined);
        
        // Clear custom markers
        this.customMarkers.forEach((markers, key) => {
            if (Array.isArray(markers)) {
                allMarkersToRemove.push(...markers);
            } else if (markers) {
                allMarkersToRemove.push(markers);
            }
        });
        
        // Remove markers in batches
        for (let i = 0; i < allMarkersToRemove.length; i += batchSize) {
            const batch = allMarkersToRemove.slice(i, i + batchSize);
            batch.forEach(marker => {
                if (marker && this.map.hasLayer(marker)) {
                    this.map.removeLayer(marker);
                }
            });
        }
        
        // Reset arrays
        this.markers = [];
        this.routeMarkers = [];
        this.customMarkers.clear();
        this.startLocationMarker = null;
        this.currentLocationMarker = null;
        
        console.log('✅ Batch marker removal complete');
    }

    clearAllInputs() {
        const inputs = {
            'startLocation': 'Enter city or use my location',
            'mapSearch': '',
            'destination': ''
        };

        Object.entries(inputs).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.value = '';
                if (value) element.placeholder = value;
            }
        });

        // Reset filters
        const destinationType = document.getElementById('destinationType');
        if (destinationType) destinationType.value = 'all';

        // Clear info panels
        const infoPanels = ['destinationInfo', 'routeInfo'];
        infoPanels.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.innerHTML = id === 'destinationInfo' ? '<p class="text-muted">Click on a marker to see details</p>' : '';
                element.style.display = 'none';
                element.classList.add('hidden');
            }
        });
    }

    showCleanMapStatus() {
        const cleanMapView = document.getElementById('cleanMapView');
        if (cleanMapView) {
            cleanMapView.classList.remove('hidden');
            setTimeout(() => cleanMapView.classList.add('hidden'), 2000); // Reduced to 2000ms
        }
    }

    // MAP CONTROLS
    addMapControls() {
        const controls = L.control({ position: 'topright' });
        
        controls.onAdd = () => {
            const div = L.DomUtil.create('div', 'map-controls');
            div.innerHTML = `
                <div class="map-legend">
                    <h4>📍 Destination Types</h4>
                    <div class="legend-item"><span class="legend-color" style="background-color: #e74c3c"></span><span>Historical</span></div>
                    <div class="legend-item"><span class="legend-color" style="background-color: #27ae60"></span><span>Nature</span></div>
                    <div class="legend-item"><span class="legend-color" style="background-color: #3498db"></span><span>Urban</span></div>
                    <div class="legend-item"><span class="legend-color" style="background-color: #713d3d"></span><span>Cultural</span></div>
                    <div class="legend-item"><span class="legend-color" style="background-color: #f39c12"></span><span>Beach</span></div>
                    <div class="legend-item"><span class="legend-color" style="background-color: #8e44ad"></span><span>Adventure</span></div>
                </div>
            `;
            return div;
        };
        
        controls.addTo(this.map);
    }

    // FALLBACK DATA
    async useEnhancedFallbackData() {
        console.log('Using enhanced fallback country data...');
        
        const fallbackCountries = [
            // Europe
            { name: { common: "France" }, capital: ["Paris"], latlng: [48.8566, 2.3522], region: "Europe", population: 67391582 },
            { name: { common: "United Kingdom" }, capital: ["London"], latlng: [51.5074, -0.1278], region: "Europe", population: 67215293 },
            { name: { common: "Germany" }, capital: ["Berlin"], latlng: [52.5200, 13.4050], region: "Europe", population: 83240525 },
            { name: { common: "Italy" }, capital: ["Rome"], latlng: [41.9028, 12.4964], region: "Europe", population: 59554023 },
            { name: { common: "Spain" }, capital: ["Madrid"], latlng: [40.4168, -3.7038], region: "Europe", population: 46754778 },
            
            // Asia
            { name: { common: "China" }, capital: ["Beijing"], latlng: [39.9042, 116.4074], region: "Asia", population: 1439323776 },
            { name: { common: "Japan" }, capital: ["Tokyo"], latlng: [35.6762, 139.6503], region: "Asia", population: 126476461 },
            { name: { common: "India" }, capital: ["New Delhi"], latlng: [28.6139, 77.2090], region: "Asia", population: 1380004385 },
            
            // Americas
            { name: { common: "United States" }, capital: ["Washington, D.C."], latlng: [38.9072, -77.0369], region: "North America", population: 331002651 },
            { name: { common: "Canada" }, capital: ["Ottawa"], latlng: [45.4215, -75.6972], region: "North America", population: 38005238 },
            { name: { common: "Brazil" }, capital: ["Brasília"], latlng: [-15.7975, -47.8919], region: "South America", population: 212559417 },
            
            // Africa
            { name: { common: "Egypt" }, capital: ["Cairo"], latlng: [30.0444, 31.2357], region: "Africa", population: 102334404 },
            { name: { common: "South Africa" }, capital: ["Pretoria"], latlng: [-25.7479, 28.2293], region: "Africa", population: 59308690 },
            
            // Oceania
            { name: { common: "Australia" }, capital: ["Canberra"], latlng: [-35.2809, 149.1300], region: "Oceania", population: 25499884 }
        ];

        this.travelSpots = this.countriesToTravelSpots(fallbackCountries);
        this.buildSearchIndex();
        this.updateStatistics();
        this.updateDestinationDropdown();
        
        if (this.mapInitialized) {
            this.addTravelMarkers();
        }
        
        console.log(`✅ Loaded ${this.travelSpots.length} fallback destinations`);
    }
}

// ENHANCED STYLES
const enhancedStyles = `
    .search-suggestions {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-radius: 4px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        z-index: 1000;
        max-height: 200px;
        overflow-y: auto;
    }
    
    .search-suggestion {
        padding: 8px 12px;
        cursor: pointer;
        border-bottom: 1px solid #f0f0f0;
        transition: background-color 0.2s;
        font-size: 0.9rem;
    }
    
    .search-suggestion:hover {
        background-color: #f8f9fa;
    }
    
    .search-suggestion:last-child {
        border-bottom: none;
    }
    
    .search-message {
        padding: 8px 12px;
        margin-top: 5px;
        border-radius: 4px;
        font-size: 0.9rem;
        border: 1px solid transparent;
    }
    
    .search-message-success {
        background-color: #d4edda;
        color: #155724;
        border-color: #c3e6cb;
    }
    
    .search-message-warning {
        background-color: #fff3cd;
        color: #856404;
        border-color: #ffeaa7;
    }
    
    .search-message-error {
        background-color: #f8d7da;
        color: #721c24;
        border-color: #f5c6cb;
    }
    
    .search-message-info {
        background-color: #d1ecf1;
        color: #0c5460;
        border-color: #bee5eb;
    }
    
    .loading-spinner {
        text-align: center;
        padding: 20px;
        color: #1a2a6c;
    }
    
    .loading-spinner .fa-globe {
        font-size: 2rem;
        margin-bottom: 10px;
        color: #1a2a6c;
    }
    
    .map-controls {
        background: white;
        padding: 10px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        max-width: 200px;
    }
    
    .map-legend h4 {
        margin: 0 0 8px 0;
        font-size: 0.9rem;
        color: #333;
    }
    
    .legend-item {
        display: flex;
        align-items: center;
        margin-bottom: 4px;
        font-size: 0.8rem;
    }
    
    .legend-color {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        margin-right: 8px;
        border: 2px solid white;
        box-shadow: 0 0 2px rgba(0,0,0,0.3);
    }
    
    .current-location-marker,
    .start-location-marker {
        background: transparent !important;
        border: none !important;
    }
    
    .route-line {
        stroke-dasharray: 10, 5;
    }
    
    #routeInfo {
        background: white;
        padding: 15px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        margin-top: 10px;
    }
    
    .hidden {
        display: none !important;
    }
    
    .route-input-group {
        margin-bottom: 15px;
        position: relative;
    }
    
    .route-input-group label {
        display: block;
        margin-bottom: 5px;
        font-weight: 500;
    }
    
    .route-input {
        width: 100%;
        padding: 8px 12px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 0.9rem;
    }
    
    .route-buttons {
        display: flex;
        gap: 10px;
        margin-bottom: 15px;
    }
    
    .route-btn {
        flex: 1;
        padding: 10px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.2s ease;
    }
    
    .route-btn.primary {
        background: linear-gradient(135deg, #1a2a6c, #b21f1f);
        color: white;
    }
    
    .route-btn.secondary {
        background: #6c757d;
        color: white;
    }
    
    .route-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
    
    .clear-all-btn {
        background: linear-gradient(135deg, #dc3545, #c82333);
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.2s ease;
        width: 100%;
        margin-top: 10px;
        position: relative;
        overflow: hidden;
    }
    
    .clear-all-btn:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
    
    .clear-all-btn:disabled {
        background: #6c757d;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
    }

    .clear-all-btn.loading {
        background: #6c757d;
    }

    .clean-map-view {
        background: linear-gradient(135deg, #f8f9fa, #e9ecef);
        border: 2px dashed #dee2e6;
        border-radius: 8px;
        padding: 12px;
        text-align: center;
        margin-top: 15px;
        color: #6c757d;
        font-size: 0.9rem;
        font-weight: 500;
        animation: fadeInOut 2s ease-in-out;
    }

    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateY(-10px); }
        20% { opacity: 1; transform: translateY(0); }
        80% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-10px); }
    }

    .destination-details {
        padding: 15px;
    }

    .destination-title {
        color: #1a2a6c;
        font-weight: 600;
        margin-bottom: 10px;
    }

    .destination-description {
        color: #666;
        font-size: 0.9rem;
        line-height: 1.5;
        margin-bottom: 15px;
    }

    .destination-meta {
        font-size: 0.85rem;
    }

    .set-destination-btn {
        background: linear-gradient(135deg, #1a2a6c, #b21f1f);
        border: none;
        padding: 10px 15px;
        font-weight: 500;
    }

    .set-destination-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    .fa-spin {
        animation: spin 1s linear infinite;
    }

    /* Responsive design */
    @media (max-width: 768px) {
        .map-controls {
            max-width: 150px;
            padding: 8px;
        }
        
        .map-legend h4 {
            font-size: 0.8rem;
        }
        
        .legend-item {
            font-size: 0.7rem;
        }
        
        .search-suggestions {
            max-height: 150px;
        }
        
        .destination-details {
            padding: 10px;
        }
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = enhancedStyles;
document.head.appendChild(styleSheet);

// GLOBAL INITIALIZATION WITH ERROR HANDLING
let vivasMap;

function initializeVivasMap() {
    try {
        vivasMap = new VivasMap();
        window.vivasMap = vivasMap;
        
        // Add the missing function to global scope
        window.focusOnDestination = function(destinationName) {
            if (window.vivasMap) {
                window.vivasMap.focusOnDestination(destinationName);
            }
        };
        
        console.log('🎉 Vivas Map successfully initialized');
    } catch (error) {
        console.error('💥 Failed to initialize Vivas Map:', error);
        
        // Show user-friendly error message
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 15px;
            border-radius: 5px;
            z-index: 10000;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        errorDiv.innerHTML = `
            <strong>Map Error</strong>
            <p style="margin: 5px 0 0 0; font-size: 0.9rem;">
                Unable to load map functionality. Please refresh the page.
            </p>
        `;
        document.body.appendChild(errorDiv);
        
        // Auto remove error message
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }
}

// Fix for your HTML button - Add this to prevent the error
document.addEventListener('DOMContentLoaded', function() {
    // Fix the button that's causing the error
    const focusButtons = document.querySelectorAll('button[onclick*="focusOnDestination"]');
    focusButtons.forEach(button => {
        const originalOnClick = button.getAttribute('onclick');
        button.removeAttribute('onclick');
        button.addEventListener('click', function() {
            const destinationName = this.getAttribute('data-destination') || 
                                  this.textContent.trim() || 
                                  'Unknown';
            if (window.vivasMap && window.vivasMap.focusOnDestination) {
                window.vivasMap.focusOnDestination(destinationName);
            }
        });
    });
});

// Robust initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeVivasMap);
} else {
    initializeVivasMap();
}

// Global function to auto-fill destination in forms
window.autoFillDestination = function(destinationName) {
    const elements = {
        'destination': destinationName,
        'toCity': destinationName,
        'activityDestination': destinationName
    };

    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            element.value = value;
        }
    });

    console.log('Destination selected:', destinationName);
    
    if (window.vivasMap) {
        window.vivasMap.showUserMessage(`Destination "${destinationName}" selected!`, 'success');
    }
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VivasMap };
}