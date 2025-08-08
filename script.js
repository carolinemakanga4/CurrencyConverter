// DOM Elements
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const amountInput = document.getElementById('amount');
const convertBtn = document.getElementById('convert-btn');
const result = document.getElementById('result');
const error = document.getElementById('error');
const swapBtn = document.getElementById('swap-btn');

// Currency data with symbols and names
const currencyData = {
  'USD': { symbol: '$', name: 'US Dollar' },
  'EUR': { symbol: '€', name: 'Euro' },
  'GBP': { symbol: '£', name: 'British Pound' },
  'ZAR': { symbol: 'R', name: 'South African Rand' },
  'JPY': { symbol: '¥', name: 'Japanese Yen' },
  'CAD': { symbol: 'C$', name: 'Canadian Dollar' },
  'AUD': { symbol: 'A$', name: 'Australian Dollar' },
  'KES': { symbol: 'KSh', name: 'Kenyan Shilling' },
  'NGN': { symbol: '₦', name: 'Nigerian Naira' },
  'INR': { symbol: '₹', name: 'Indian Rupee' }
};

// Rate limiting
let lastApiCall = 0;
const API_COOLDOWN = 1000; // 1 second between calls

// Initialize the application
function init() {
  populateCurrencies();
  setDefaultValues();
  setupEventListeners();
  validateInput();
}

// Populate currency dropdowns
function populateCurrencies() {
  const currencies = Object.keys(currencyData);
  
  currencies.forEach(currency => {
    const option = document.createElement('option');
    option.value = currency;
    option.textContent = `${currency} - ${currencyData[currency].name}`;
    
    fromCurrency.appendChild(option.cloneNode(true));
    toCurrency.appendChild(option);
  });
}

// Set default values
function setDefaultValues() {
  fromCurrency.value = 'USD';
  toCurrency.value = 'ZAR';
}

// Setup event listeners
function setupEventListeners() {
  amountInput.addEventListener('input', validateInput);
  fromCurrency.addEventListener('change', validateInput);
  toCurrency.addEventListener('change', validateInput);
  swapBtn.addEventListener('click', swapCurrencies);
  
  // Enter key support
  amountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      convertCurrency();
    }
  });
}

// Validate input and enable/disable convert button
function validateInput() {
  const amount = parseFloat(amountInput.value);
  const isValid = amount > 0 && !isNaN(amount);
  
  convertBtn.disabled = !isValid;
  
  if (isValid) {
    hideError();
  }
}

// Swap currencies
function swapCurrencies() {
  const temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
  validateInput();
}

// Show loading state
function showLoading() {
  convertBtn.disabled = true;
  const btnText = convertBtn.querySelector('.btn-text');
  const spinner = convertBtn.querySelector('.loading-spinner');
  
  btnText.style.display = 'none';
  spinner.style.display = 'inline-block';
}

// Hide loading state
function hideLoading() {
  const btnText = convertBtn.querySelector('.btn-text');
  const spinner = convertBtn.querySelector('.loading-spinner');
  
  btnText.style.display = 'inline-block';
  spinner.style.display = 'none';
  validateInput();
}

// Show error message
function showError(message) {
  error.textContent = message;
  error.style.display = 'block';
  result.style.display = 'none';
}

// Hide error message
function hideError() {
  error.style.display = 'none';
  result.style.display = 'flex';
}

// Format currency amount
function formatCurrency(amount, currency) {
  const symbol = currencyData[currency]?.symbol || currency;
  return `${symbol}${parseFloat(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

// Main conversion function
async function convertCurrency() {
  const amount = amountInput.value.trim();
  const from = fromCurrency.value;
  const to = toCurrency.value;

  // Input validation
  if (!amount) {
    showError("Please enter an amount to convert.");
    return;
  }

  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    showError("Please enter a valid positive number.");
    return;
  }

  if (from === to) {
    result.innerHTML = `${formatCurrency(numAmount, from)} = ${formatCurrency(numAmount, to)}`;
    result.style.display = 'flex';
    hideError();
    return;
  }

  // Rate limiting
  const now = Date.now();
  if (now - lastApiCall < API_COOLDOWN) {
    showError("Please wait a moment before making another request.");
    return;
  }

  showLoading();
  hideError();
  lastApiCall = now;

  try {
    // Try multiple API endpoints for better reliability
    const convertedAmount = await tryMultipleApis(numAmount, from, to);
    displayResult(numAmount, from, to, convertedAmount);
  } catch (error) {
    console.error('Conversion error:', error);
    showError("Unable to fetch exchange rates. Please try again later.");
  } finally {
    hideLoading();
  }
}

// Try multiple API endpoints for better reliability
async function tryMultipleApis(amount, from, to) {
  const apis = [
    {
      url: `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`,
      type: 'exchangerate-host'
    },
    {
      url: `https://api.exchangerate-api.com/v4/latest/${from}`,
      type: 'exchangerate-api'
    },
    {
      url: `https://open.er-api.com/v6/latest/${from}`,
      type: 'open-er-api'
    }
  ];

  for (let i = 0; i < apis.length; i++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(apis[i].url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      
      // Handle different API response formats
      if (apis[i].type === 'exchangerate-host' && data.result) {
        return data.result;
      } else if ((apis[i].type === 'exchangerate-api' || apis[i].type === 'open-er-api') && data.rates && data.rates[to]) {
        return amount * data.rates[to];
      }
    } catch (error) {
      console.warn(`API ${i + 1} failed:`, error);
      if (i === apis.length - 1) {
        throw new Error('All APIs failed');
      }
    }
  }
  
  throw new Error('No valid response from any API');
}

// Display the conversion result
function displayResult(amount, from, to, convertedAmount) {
  const fromFormatted = formatCurrency(amount, from);
  const toFormatted = formatCurrency(convertedAmount, to);
  
  result.innerHTML = `
    <div>
      <div style="font-size: 24px; margin-bottom: 10px;">
        ${fromFormatted} = ${toFormatted}
      </div>
      <div style="font-size: 14px; color: #666;">
        1 ${from} = ${formatCurrency(convertedAmount / amount, to)}
      </div>
    </div>
  `;
  
  result.style.display = 'flex';
  hideError();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
