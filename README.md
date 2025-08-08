Currency Converter

A modern, responsive currency converter web application with real-time exchange rates.

Features

**Enhanced User Experience**
- **Modern UI Design**: Beautiful gradient background with card-based layout
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Loading States**: Visual feedback during API calls with spinning animation
- **Error Handling**: Comprehensive error messages for various scenarios
- **Accessibility**: ARIA labels, keyboard navigation, and focus indicators

**Smart Functionality**
- **Currency Swapping**: One-click button to swap source and target currencies
- **Input Validation**: Real-time validation with helpful error messages
- **Rate Limiting**: Prevents API spam with 1-second cooldown between requests
- **Multiple API Fallback**: Uses multiple exchange rate APIs for reliability
- **Currency Symbols**: Displays proper currency symbols ($, €, £, etc.)

**Supported Currencies**
- USD (US Dollar)
- EUR (Euro)
- GBP (British Pound)
- ZAR (South African Rand)
- JPY (Japanese Yen)
- CAD (Canadian Dollar)
- AUD (Australian Dollar)
- KES (Kenyan Shilling)
- NGN (Nigerian Naira)
- INR (Indian Rupee)

Technical Improvements

 **Error Handling**
- Input validation for negative numbers and invalid amounts
- Network error handling with user-friendly messages
- API timeout protection (5-second timeout)
- Graceful fallback when APIs are unavailable

 **Performance & Reliability**
- Multiple API endpoints for redundancy
- Rate limiting to prevent API abuse
- Efficient DOM manipulation
- Optimized CSS with smooth animations

**User Interface**
- Clean, modern design with gradient backgrounds
- Hover effects and smooth transitions
- Mobile-first responsive design
- Loading spinners and visual feedback
- Proper focus states for accessibility

Usage

1. **Enter Amount**: Type a positive number in the amount field
2. **Select Currencies**: Choose source and target currencies from dropdowns
3. **Convert**: Click the "Convert" button or press Enter
4. **Swap**: Use the ⇄ button to quickly swap currencies
5. **View Results**: See the conversion result with exchange rate details

API Integration

The application uses multiple exchange rate APIs for reliability:
- `exchangerate.host` (primary)
- `exchangerate-api.com` (fallback)
- `open.er-api.com` (fallback)

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Local Development

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Or serve with a local server:
   ```bash
   python -m http.server 8000
   ```
4. Navigate to `http://localhost:8000`

## File Structure

```
CurrencyConverter/
├── index.html      # Main HTML structure
├── style.css       # Modern styling and responsive design
├── script.js       # Enhanced JavaScript functionality
└── README.md       # This documentation
```

 Recent Improvements

- Fixed potential API reliability issues
- Added comprehensive error handling
- Implemented loading states and user feedback
- Enhanced mobile responsiveness
- Added accessibility features
- Improved input validation
- Added currency swapping functionality
- Implemented rate limiting
- Added multiple API fallback system
- Enhanced visual design with modern UI elements 