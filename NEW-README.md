# 🚴 DRZ Cycle Shop Website

A modern, responsive bike shop e-commerce website with admin dashboard and real-time synchronization.

## ✨ Features

### Customer Features
- 🎠 **Interactive Carousels** - Auto-scrolling Top Trending & Top Sales sections
- 🛒 **Shopping Cart** - Add to cart with flying animations
- 🔍 **Advanced Search** - Search bikes by name, category, or description
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🗺️ **Google Maps Integration** - Find shop location easily
- 💫 **Smooth Animations** - Modern UI with engaging interactions

### Admin Features
- 📊 **Dashboard** - Real-time statistics and inventory overview
- ➕ **Add/Edit Bikes** - Drag & drop image upload or URL
- 🏷️ **Manage Featured Items** - Control what appears in carousels
- 📦 **Order Management** - Track customer orders
- 💾 **Export/Import** - Backup and restore data
- 🔄 **Auto-Sync** - Changes sync across all devices

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Zeyu02/website-test-drz.git
   cd website-test-drz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the application**
   ```bash
   cp config.example.js config.js
   ```
   Edit `config.js` with your settings:
   - Change `API_URL` to your server IP/domain
   - **Change default admin credentials** (important!)
   - Update shop information

4. **Setup data files**
   ```bash
   cp data/bikes.example.json data/bikes.json
   cp data/orders.example.json data/orders.json
   ```

5. **Start the server**
   ```bash
   node server.js
   ```

6. **Access the website**
   - Customer site: Open `index.html` with Live Server
   - Admin login: `http://localhost:5500/admin-login.html`
   - Default credentials: Check your `config.js` file

## 📁 Project Structure

```
website-test-drz/
├── index.html              # Main customer website
├── script.js               # Customer site functionality
├── styles.css              # Customer site styles
├── admin-login.html        # Admin login page
├── admin-dashboard.html    # Admin dashboard
├── admin-dashboard.js      # Admin functionality
├── admin-styles.css        # Admin styles
├── server.js               # Backend API server
├── config.js               # Configuration (NOT in repo)
├── config.example.js       # Configuration template
├── img/                    # Images and logos
├── data/                   # Database files
│   ├── bikes.json         # Bike inventory (NOT in repo)
│   ├── orders.json        # Customer orders (NOT in repo)
│   ├── bikes.example.json # Sample data
│   └── orders.example.json # Empty orders template
└── node_modules/          # Dependencies
```

## 🔒 Security Notes

⚠️ **IMPORTANT - Before deploying:**

1. **Change default admin credentials** in `config.js`
2. **Never commit** `config.js`, `data/bikes.json`, or `data/orders.json` to GitHub
3. **Use HTTPS** in production
4. **Set up proper authentication** for production use
5. **Configure firewall** to restrict API access

### Files NOT included in repository:
- `config.js` - Contains your credentials
- `data/bikes.json` - Your actual inventory
- `data/orders.json` - Customer orders
- `node_modules/` - Dependencies

## 🌐 Deployment

### Local Network (Testing)
1. Get your PC's IP address: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Update `config.js` with your IP
3. Ensure devices are on same WiFi
4. Access from phone: `http://YOUR_IP:5500`

### Production Deployment
1. Use a hosting service (Vercel, Netlify, Heroku, etc.)
2. Set environment variables instead of config.js
3. Use a proper database (MongoDB, PostgreSQL)
4. Implement JWT authentication
5. Add rate limiting and security headers

## 🛠️ Configuration

Edit `config.js`:

```javascript
const CONFIG = {
    API_URL: 'http://YOUR_IP:3000/api',
    ADMIN_USERNAME: 'your_username',
    ADMIN_PASSWORD: 'your_secure_password',
    SHOP_NAME: 'Your Shop Name',
    SHOP_LOCATION: 'Your Address',
    FACEBOOK_PAGE: 'https://facebook.com/your-page',
    PRIMARY_COLOR: '#1FA8C0'
};
```

## 📖 Usage Guide

### Managing Inventory
1. Login to admin dashboard
2. Navigate to "Inventory" section
3. Click "Add Bike" or "Edit" existing bikes
4. Check "Trending" or "Top Sale" to feature in carousels
5. Changes sync automatically to customer site

### Processing Orders
1. Customers checkout and enter contact info
2. View orders in "Orders" section of admin
3. Update status: Pending → Processing → Completed
4. Delete completed orders when done

### Monthly Updates
- Uncheck "Trending" on old items
- Check "Trending" on new featured items
- Update prices as needed
- Export data regularly for backups

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ for DRZ Cycle Shop**
