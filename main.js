// MBU Transport Connect - Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    console.log('MBU Transport Connect application loaded');
    
    // Mobile Navigation Toggle (placeholder for future implementation)
    const setupMobileNav = () => {
        // This will be implemented when we add the mobile menu button
        console.log('Mobile navigation will be implemented here');
    };
    
    // Simulated Auto Location Data (for demonstration purposes)
    const simulateAutoLocations = () => {
        return [
            { id: 'auto1', lat: 13.6288, lng: 79.4192, available: true, driver: 'Ramesh', phone: '9876543210' },
            { id: 'auto2', lat: 13.6290, lng: 79.4195, available: true, driver: 'Suresh', phone: '9876543211' },
            { id: 'auto3', lat: 13.6285, lng: 79.4190, available: false, driver: 'Mahesh', phone: '9876543212' },
            { id: 'auto4', lat: 13.6292, lng: 79.4198, available: true, driver: 'Ganesh', phone: '9876543213' },
        ];
    };
    
    // Fare Calculator Function
    const calculateFare = (distance, passengers = 1, peakHours = false) => {
        // Base fare
        let baseFare = 30;
        
        // Distance fare (₹15 per km)
        let distanceFare = distance * 15;
        
        // Peak hours surcharge (10% extra during peak hours)
        let peakSurcharge = peakHours ? (baseFare + distanceFare) * 0.1 : 0;
        
        // Shared ride discount (20% discount per additional passenger, up to 40%)
        let sharedDiscount = 0;
        if (passengers > 1) {
            const discountPercentage = Math.min((passengers - 1) * 0.2, 0.4);
            sharedDiscount = (baseFare + distanceFare + peakSurcharge) * discountPercentage;
        }
        
        // Calculate total fare
        const totalFare = baseFare + distanceFare + peakSurcharge - sharedDiscount;
        
        return {
            baseFare,
            distanceFare,
            peakSurcharge,
            sharedDiscount,
            totalFare: Math.round(totalFare)
        };
    };
    
    // Function to check if current time is peak hours
    const isPeakHours = () => {
        const now = new Date();
        const hours = now.getHours();
        const day = now.getDay(); // 0 = Sunday, 6 = Saturday
        
        // Define peak hours: Weekdays 8-10 AM and 5-7 PM, Weekends 10 AM-8 PM
        if (day >= 1 && day <= 5) { // Weekdays
            return (hours >= 8 && hours < 10) || (hours >= 17 && hours < 19);
        } else { // Weekends
            return hours >= 10 && hours < 20;
        }
    };
    
    // Example usage of fare calculator (for testing)
    const testFareCalculator = () => {
        const distance = 5; // 5 km
        const passengers = 2; // 2 passengers (shared ride)
        const peakHours = isPeakHours();
        
        const fare = calculateFare(distance, passengers, peakHours);
        console.log('Fare calculation example:');
        console.log(`Distance: ${distance} km`);
        console.log(`Passengers: ${passengers}`);
        console.log(`Peak Hours: ${peakHours ? 'Yes' : 'No'}`);
        console.log('Fare Breakdown:', fare);
    };
    
    // Run test function
    testFareCalculator();
    
    // Initialize the application
    const initApp = () => {
        setupMobileNav();
        
        // Additional initialization code will be added as we develop more features
    };
    
    // Start the application
    initApp();
});