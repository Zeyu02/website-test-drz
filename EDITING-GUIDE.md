# 📝 How to Edit Your DRZ Cycle Shop Website

## 🎯 Quick Guide for Managing Your Bike Inventory

### ✅ Logo is Now Working!
Your logo is located at: `img/Drz.jpg` and is displayed on the website.

---

## 📦 How to Add a New Bike

1. **Open** [script.js](script.js)
2. **Find** the `bikesData` array (starts at line 2)
3. **Add** a new bike object before the closing `];`

**Example - Adding a New Bike:**
```javascript
{
    id: 16,  // IMPORTANT: Use a unique number
    name: "Your Bike Name Here",
    category: "mountain",  // Options: "mountain", "bmx", "road", "hybrid", "kids"
    price: 35000,  // Price in pesos (no comma, just the number)
    image: "https://your-image-url.com/bike.jpg",
    description: "Short description of the bike",
    trending: false,  // Set to true to show in Top Trending
    topSale: false,   // Set to true to show in Top Sales
    inStock: true     // Set to false to mark as OUT OF STOCK
},
```

**🔢 Important Notes:**
- Always use a unique `id` number (don't repeat IDs)
- Don't forget the comma `,` at the end
- Keep the exact format with quotes and colons

---

## 🚫 How to Mark a Bike as OUT OF STOCK

1. **Open** [script.js](script.js)
2. **Find** the bike you want to mark as out of stock
3. **Change** `inStock: true` to `inStock: false`

**Example:**
```javascript
{
    id: 1,
    name: "Trek X-Caliber 9",
    category: "mountain",
    price: 4000,
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=600",
    description: "Premium mountain bike with advanced suspension",
    trending: true,
    topSale: false,
    inStock: false  // ← Changed from true to false
},
```

**What happens when out of stock:**
- Shows "OUT OF STOCK" badge (gray color)
- Price changes to "Out of Stock" text
- Product card becomes slightly faded
- Button says "Contact for Availability"

---

## 💰 How to Change a Bike's Price

1. **Open** [script.js](script.js)
2. **Find** the bike
3. **Change** the `price:` value

**Example:**
```javascript
price: 4000,  // Change this number
```

---

## ✏️ How to Edit Bike Details

You can edit any of these fields:
- `name:` - The bike's name
- `description:` - The description text
- `image:` - The image URL
- `category:` - The category (mountain/bmx/road/hybrid/kids)
- `trending:` - true/false (shows in Top Trending section)
- `topSale:` - true/false (shows in Top Sales section)

**Example - Editing Everything:**
```javascript
{
    id: 1,
    name: "New Bike Name",           // ← Changed
    category: "bmx",                 // ← Changed from mountain to bmx
    price: 25000,                    // ← Changed price
    image: "https://newimage.com/bike.jpg",  // ← Changed image
    description: "New description",  // ← Changed
    trending: true,                  // ← Now shows in trending
    topSale: false,
    inStock: true
},
```

---

## 🗑️ How to Delete/Remove a Bike

1. **Open** [script.js](script.js)
2. **Find** the entire bike object (from `{` to `},`)
3. **Delete** the entire section

**Before:**
```javascript
{
    id: 5,
    name: "Bike to Delete",
    ...
},  // ← Delete from { to here (including the comma)
{
    id: 6,
    name: "Next Bike",
```

**After:**
```javascript
{
    id: 6,
    name: "Next Bike",
```

---

## 🖼️ How to Change Bike Images

### Option 1: Use Image URLs (Easiest)
Just paste the image URL from the internet:
```javascript
image: "https://website.com/path/to/bike-image.jpg",
```

### Option 2: Use Your Own Images
1. Create a folder called `img` (you already have this)
2. Save your bike images in the `img` folder
3. Use the path like this:
```javascript
image: "img/my-bike-photo.jpg",
```

---

## 📞 How to Change Contact Information

1. **Open** [index.html](index.html)
2. **Search for** "About Us" section (around line 130)
3. **Edit** the links:

```html
<a href="https://www.facebook.com/drzcycleshop" target="_blank">facebook.com/drzcycleshop</a>

<a href="mailto:kholotrenz@gmail.com">kholotrenz@gmail.com</a>

<a href="tel:+639458941747">+63 945 894 1747</a>
```

---

## 🎨 How to Change Colors

1. **Open** [styles.css](styles.css)
2. **Find** the `:root` section at the top (around line 7)
3. **Change** the color codes:

```css
:root {
    --primary-color: #1FA8C0;  /* Change this for main cyan color */
    --secondary-color: #2C3E50; /* Change this for dark gray */
}
```

**Popular colors:**
- Red: `#ff0000`
- Blue: `#0066ff`
- Green: `#00cc00`
- Orange: `#ff6600`
- Purple: `#9900ff`

---

## 💾 After Making Changes

1. **Save** the file (Ctrl + S)
2. **Refresh** your browser (F5 or Ctrl + R)
3. Your changes will appear!

---

## ⚠️ Common Mistakes to Avoid

❌ **Forgetting commas** between bikes
✅ Always put `,` after each bike object (except the last one)

❌ **Repeating ID numbers**
✅ Each bike must have a unique `id`

❌ **Forgetting quotes** around text
✅ Use quotes: `name: "Bike Name"` not `name: Bike Name`

❌ **Breaking the brackets**
✅ Make sure all `{` have matching `}`

---

## 🆘 If Something Breaks

1. **Undo your changes** (Ctrl + Z)
2. **Save** the file
3. **Refresh** the browser
4. Try again more carefully

---

## 📱 Testing Your Website

After making changes, test these:
- ✅ Search bar works
- ✅ Category filters work
- ✅ Hover over bikes shows popup
- ✅ Out of stock items show correctly
- ✅ Prices display properly
- ✅ Contact links work

---

## 🚀 Ready to Deploy?

Once you're happy with your changes:
1. Upload all files to your web hosting
2. Make sure the `img` folder is included
3. Test the live website

---

**Need help?** Check [README.md](README.md) for more details or contact your web developer!
