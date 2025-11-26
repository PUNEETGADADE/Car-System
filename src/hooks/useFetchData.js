import data from '../DATA/data.json';

const fetchUsers = async () => {
    // Return mock users data
    const mockUsers = [
        { id: '1', email: 'admin@gmail.com', role: 'admin' },
        { id: '2', email: 'user@gmail.com', role: 'user' }
    ];
    return mockUsers;
}

const fetchBrands = async () => {
    // Extract brands from local data
    const brands = {};
    data.vehicles.forEach((vehicle, index) => {
        brands[index] = vehicle.brand;
    });
    return brands;
}

const fetchModels = async () => {
    // Extract models from local data with proper structure
    const models = {};
    data.vehicles.forEach((vehicle, brandIndex) => {
        const modelNames = Object.keys(vehicle.model);
        models[brandIndex] = {
            brandId: brandIndex,
            models: modelNames
        };
    });
    return models;
}

const fetchCars = async () => {
    // Extract cars from local data with proper structure
    const cars = {};
    let carIndex = 0;
    
    // Price ranges based on brand (per day)
    const brandPricing = {
        'Hyundai': { min: 1000, max: 2000 },
        'BMW': { min: 3500, max: 5000 },
        'Opel': { min: 1500, max: 2500 },
        'Toyota': { min: 2000, max: 3000 },
        'Nissan': { min: 2500, max: 3500 }
    };
    
    data.vehicles.forEach((vehicle, brandIndex) => {
        const brand = vehicle.brand;
        const modelNames = Object.keys(vehicle.model);
        const pricing = brandPricing[brand] || { min: 1000, max: 3000 };
        
        modelNames.forEach((modelName, modelIndex) => {
            const modelData = vehicle.model[modelName];
            // Generate price based on brand range
            const dailyPrice = Math.floor(Math.random() * (pricing.max - pricing.min + 1)) + pricing.min;
            
            cars[carIndex] = {
                brandId: brandIndex,
                modelId: modelIndex,
                brand: brand,
                model: modelName,
                image: modelData.imageUrl,
                power: modelData.power,
                engineSize: modelData.engineSize,
                gearbox: modelData.gearbox,
                bodyType: modelData.bodyType,
                fuelType: modelData.fuelType,
                dailyPrice: dailyPrice, // Price per day
                carCount: Math.floor(Math.random() * 5) + 1 // Random stock between 1-5
            };
            carIndex++;
        });
    });
    return cars;
}

const fetchLocations = async () => {
    // Return locations from local data
    const locations = {};
    data.locations.forEach((location, index) => {
        locations[index] = location;
    });
    return locations;
}

const fetchReservations = async (owner) => {
    // Get reservations from localStorage
    const savedReservations = localStorage.getItem('reservations');
    let allReservations = savedReservations ? JSON.parse(savedReservations) : [];
    
    // If no saved reservations, use demo data
    if (allReservations.length === 0) {
        allReservations = [
            {
                documentId: '1',
                reservationOwner: 'demo@gmail.com',
                carId: 0,
                carBrand: 'Hyundai',
                carModel: 'Bayon',
                startDate: '2024-12-01',
                endDate: '2024-12-05',
                pickupLocation: 0,
                dropoffLocation: 2
            },
            {
                documentId: '2',
                reservationOwner: 'demo@gmail.com',
                carId: 2,
                carBrand: 'BMW',
                carModel: '320d',
                startDate: '2024-12-10',
                endDate: '2024-12-15',
                pickupLocation: 1,
                dropoffLocation: 3
            },
            {
                documentId: '3',
                reservationOwner: 'demo@gmail.com',
                carId: 5,
                carBrand: 'Nissan',
                carModel: 'Qashqai',
                startDate: '2024-12-18',
                endDate: '2024-12-22',
                pickupLocation: 0,
                dropoffLocation: 4
            }
        ];
    }
    
    // Filter by owner if specified
    if (owner) {
        return allReservations.filter(res => res.reservationOwner === owner);
    }
    
    return allReservations;
}

const saveReservation = async (reservationData) => {
    // Get existing reservations
    const savedReservations = localStorage.getItem('reservations');
    let allReservations = savedReservations ? JSON.parse(savedReservations) : [];
    
    // Add new reservation with unique ID
    const newReservation = {
        ...reservationData,
        documentId: Date.now().toString()
    };
    
    allReservations.push(newReservation);
    
    // Save to localStorage
    localStorage.setItem('reservations', JSON.stringify(allReservations));
    
    return newReservation;
}

const deleteReservation = async (documentId) => {
    // Get existing reservations
    const savedReservations = localStorage.getItem('reservations');
    let allReservations = savedReservations ? JSON.parse(savedReservations) : [];
    
    // Remove the reservation
    allReservations = allReservations.filter(res => res.documentId !== documentId);
    
    // Save back to localStorage
    localStorage.setItem('reservations', JSON.stringify(allReservations));
    
    return true;
}

const fetchContactForms = async () => {
    // Return mock contact forms
    return [];
}


export {fetchUsers, fetchBrands, fetchModels, fetchCars, fetchLocations, fetchReservations, saveReservation, deleteReservation, fetchContactForms}