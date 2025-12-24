# 🔒 Security Setup Guide

## Before Uploading to GitHub

### ✅ Checklist

1. **Create config.js from template**
   ```bash
   cp config.example.js config.js
   ```

2. **Change default credentials in config.js**
   - Replace `admin` with your username
   - Replace `your_secure_password_here` with a strong password
   - Update API_URL with your server address

3. **Verify .gitignore is working**
   ```bash
   git status
   ```
   Make sure these files are NOT listed:
   - config.js
   - data/bikes.json
   - data/orders.json
   - node_modules/

4. **Setup data files**
   ```bash
   cp data/bikes.example.json data/bikes.json
   cp data/orders.example.json data/orders.json
   ```

5. **Test the application**
   - Start server: `node server.js`
   - Open website with Live Server
   - Login to admin with your NEW credentials
   - Verify everything works

## What Gets Uploaded to GitHub

✅ **Safe to upload:**
- All HTML files
- All CSS files
- All JavaScript files (except config.js)
- config.example.js (template only)
- data/bikes.example.json (sample data)
- data/orders.example.json (empty template)
- package.json
- README files
- .gitignore

❌ **NEVER upload:**
- config.js (contains credentials)
- data/bikes.json (your real inventory)
- data/orders.json (customer data)
- node_modules/ (dependencies)

## After Cloning from GitHub

Anyone who clones your repo needs to:

1. Run `npm install`
2. Copy `config.example.js` to `config.js`
3. Edit `config.js` with their own settings
4. Copy example data files to actual data files
5. Start the server

## Production Security

For production deployment:

1. **Use environment variables** instead of config.js
2. **Implement JWT authentication**
3. **Use HTTPS only**
4. **Add rate limiting**
5. **Use a real database** (MongoDB, PostgreSQL)
6. **Validate all inputs**
7. **Add CSRF protection**
8. **Set security headers**

## Emergency - If You Accidentally Committed Secrets

1. **Remove from Git history:**
   ```bash
   git filter-branch --force --index-filter \
   "git rm --cached --ignore-unmatch config.js" \
   --prune-empty --tag-name-filter cat -- --all
   ```

2. **Force push:**
   ```bash
   git push origin --force --all
   ```

3. **Change all credentials immediately**

## Support

If you're unsure about security, consult with a security professional before deploying to production.
