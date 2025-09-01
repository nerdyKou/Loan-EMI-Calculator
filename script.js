// EMI Calculation Function
function calculateEMI(principal, annualRate, years) {
    // Convert annual rate to monthly rate (decimal)
    const monthlyRate = (annualRate / 100) / 12;
    
    // Convert years to months
    const totalMonths = years * 12;
    
    // Handle edge case where interest rate is 0
    if (monthlyRate === 0) {
        return principal / totalMonths;
    }
    
    // EMI Formula: P × R × (1+R)^N / ((1+R)^N - 1)
    const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths);
    const denominator = Math.pow(1 + monthlyRate, totalMonths) - 1;
    
    return numerator / denominator;
}

// Format number to Indian currency format
function formatNumber(num) {
    return new Intl.NumberFormat('en-IN').format(Math.round(num));
}

// Input validation function
function validateInput(value, min, max, errorElement) {
    if (isNaN(value) || value < min || value > max) {
        errorElement.style.display = 'block';
        return false;
    } else {
        errorElement.style.display = 'none';
        return true;
    }
}

// Display results function
function showResults(emi, principal, totalAmount, totalInterest) {
    document.getElementById('emiValue').textContent = formatNumber(emi);
    document.getElementById('totalAmount').textContent = formatNumber(totalAmount);
    document.getElementById('totalInterest').textContent = formatNumber(totalInterest);
    
    const resultContainer = document.getElementById('resultContainer');
    resultContainer.classList.add('show');
}

// Main form submission handler
document.getElementById('emiForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get input values
    const principal = parseFloat(document.getElementById('principal').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const years = parseFloat(document.getElementById('tenure').value);
    
    // Get error elements
    const principalError = document.getElementById('principalError');
    const interestError = document.getElementById('interestError');
    const tenureError = document.getElementById('tenureError');
    
    // Validate inputs
    const principalValid = validateInput(principal, 1000, 100000000, principalError);
    const interestValid = validateInput(annualRate, 0.1, 50, interestError);
    const tenureValid = validateInput(years, 1, 40, tenureError);
    
    // If all inputs are valid, calculate EMI
    if (principalValid && interestValid && tenureValid) {
        const emi = calculateEMI(principal, annualRate, years);
        const totalAmount = emi * years * 12;
        const totalInterest = totalAmount - principal;
        
        showResults(emi, principal, totalAmount, totalInterest);
        
        // Log results to console for debugging
        console.log('EMI Calculation Results:');
        console.log(`Principal: ₹${formatNumber(principal)}`);
        console.log(`Interest Rate: ${annualRate}% per annum`);
        console.log(`Tenure: ${years} years`);
        console.log(`Monthly EMI: ₹${formatNumber(emi)}`);
        console.log(`Total Amount: ₹${formatNumber(totalAmount)}`);
        console.log(`Total Interest: ₹${formatNumber(totalInterest)}`);
    }
});

// Pre-fill sample values for testing
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('principal').value = '500000';
    document.getElementById('interestRate').value = '8.5';
    document.getElementById('tenure').value = '20';
});

// Real-time validation event listeners
document.getElementById('principal').addEventListener('input', function() {
    const value = parseFloat(this.value);
    const errorElement = document.getElementById('principalError');
    validateInput(value, 1000, 100000000, errorElement);
});

document.getElementById('interestRate').addEventListener('input', function() {
    const value = parseFloat(this.value);
    const errorElement = document.getElementById('interestError');
    validateInput(value, 0.1, 50, errorElement);
});

document.getElementById('tenure').addEventListener('input', function() {
    const value = parseFloat(this.value);
    const errorElement = document.getElementById('tenureError');
    validateInput(value, 1, 40, tenureError);
});

// Additional utility functions for testing
function testEMICalculation() {
    console.log('Running EMI Calculator Tests:');
    
    // Test case 1: Standard home loan
    const test1 = calculateEMI(500000, 8.5, 20);
    console.log(`Test 1 - ₹5L at 8.5% for 20 years: ₹${formatNumber(test1)}`);
    
    // Test case 2: Car loan
    const test2 = calculateEMI(800000, 9, 5);
    console.log(`Test 2 - ₹8L at 9% for 5 years: ₹${formatNumber(test2)}`);
    
    // Test case 3: Personal loan
    const test3 = calculateEMI(200000, 12, 3);
    console.log(`Test 3 - ₹2L at 12% for 3 years: ₹${formatNumber(test3)}`);
    
    // Test case 4: Zero interest (edge case)
    const test4 = calculateEMI(100000, 0, 2);
    console.log(`Test 4 - ₹1L at 0% for 2 years: ₹${formatNumber(test4)}`);
}

// Call test function (uncomment to run tests)
// testEMICalculation();