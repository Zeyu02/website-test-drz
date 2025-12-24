// Configuration Example
// Copy this file to config.js and update with your actual values
// DO NOT commit config.js to GitHub!

const CONFIG = {
    // API Configuration
    API_URL: 'http://YOUR_IP_ADDRESS:3000/api', // e.g., 'http://192.168.1.100:3000/api'
    
    // Admin Credentials (Change these!)
    ADMIN_USERNAME: 'admin',
    ADMIN_PASSWORD: 'your_secure_password_here',
    
    // Shop Information
    SHOP_NAME: 'DRZ Cycle Shop',
    SHOP_LOCATION: 'Your Location',
    FACEBOOK_PAGE: 'https://www.facebook.com/your-page',
    
    // Theme Color
    PRIMARY_COLOR: '#1FA8C0'
};

// For Node.js (server-side)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
