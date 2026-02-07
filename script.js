console.log("Mortgage calculator connected");

document.getElementById('calculateBtn').addEventListener('click', calculateMortgage);

// Allow Enter key to trigger calculation
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        calculateMortgage();
    }
});

function calculateMortgage() {
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const rate = parseFloat(document.getElementById('interestRate').value);
    const years = parseFloat(document.getElementById('loanTerm').value);

    // Validation with specific error messages
    if (isNaN(principal) || principal <= 0) {
        displayError('Please enter a loan amount greater than $0');
        return;
    }
    if (isNaN(rate) || rate < 0 || rate > 50) {
        displayError('Please enter an interest rate between 0% and 50%');
        return;
    }
    if (isNaN(years) || years <= 0 || years > 50) {
        displayError('Please enter a loan term between 1 and 50 years');
        return;
    }

    // Calculate monthly payment using the mortgage formula
    // M = P * [r(1+r)^n] / [(1+r)^n - 1]
    // Where: M = Monthly payment, P = Principal, r = Monthly rate, n = Number of payments

    const monthlyRate = rate / 100 / 12;
    const numberOfPayments = years * 12;

    let monthlyPayment;

    if (monthlyRate === 0) {
        // If interest rate is 0, simple division
        monthlyPayment = principal / numberOfPayments;
    } else {
        const numerator = monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments);
        const denominator = Math.pow(1 + monthlyRate, numberOfPayments) - 1;
        monthlyPayment = principal * (numerator / denominator);
    }

    const totalPaid = monthlyPayment * numberOfPayments;
    const totalInterest = totalPaid - principal;

    // Display results
    displayResults(monthlyPayment, totalPaid, totalInterest);
}

function displayResults(monthlyPayment, totalPaid, totalInterest) {
    document.getElementById('monthly-payment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('total-paid').textContent = formatCurrency(totalPaid);
    document.getElementById('total-interest').textContent = formatCurrency(totalInterest);

    const resultsDiv = document.getElementById('results');
    resultsDiv.classList.remove('hidden');
}

function displayError(message) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = `<div style="color: #e74c3c; padding: 15px; background-color: #fadbd8; border-radius: 5px; font-weight: 500;">${message}</div>`;
    resultsDiv.classList.remove('hidden');
}

function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}
