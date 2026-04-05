// Function to calculate age
function calculateAge() {
    // Get the date of birth from input
    const dobInput = document.getElementById('dob').value;
    
    // Check if user entered a date
    if (dobInput === '') {
        alert('Please select your date of birth!');
        return;
    }
    
    // Convert the input to a Date object
    const dob = new Date(dobInput);
    const today = new Date();
    
    // Check if the date is in the future
    if (dob > today) {
        alert('Date of birth cannot be in the future!');
        return;
    }
    
    // Calculate the difference
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();
    
    // Adjust for negative days
    if (days < 0) {
        months--;
        // Get days in previous month
        const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += previousMonth.getDate();
    }
    
    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }
    
    // Display the result
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
}

// Optional: Allow pressing Enter to calculate
document.getElementById('dob').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculateAge();
    }
});