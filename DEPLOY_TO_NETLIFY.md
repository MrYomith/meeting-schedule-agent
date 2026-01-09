# Deploy Frontend to Netlify

Your frontend is already configured to connect to the ngrok backend at:
`https://ad1e5183508b.ngrok-free.app`

## Quick Deploy Instructions

### Option 1: Netlify CLI (Recommended - 2 minutes)

```bash
# Make sure you're in the frontend folder
cd frontend

# Install dependencies
npm install

# Build the project
npm run build

# Install Netlify CLI globally (if not already installed)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy to production
netlify deploy --prod --dir=dist
```

When prompted:
- Select your existing site: `celebrated-kringle-6416f3`
- Confirm deployment

### Option 2: Drag & Drop (Easiest - 1 minute)

```bash
# Build the project
cd frontend
npm install
npm run build
```

Then:
1. Go to https://app.netlify.com/sites/celebrated-kringle-6416f3/deploys
2. Drag the `frontend/dist` folder onto the page
3. Wait for deployment to complete

### Option 3: Git Deploy (Auto-deploy on every push)

If your site is connected to a Git repository:

```bash
# From the root of your project
git add .
git commit -m "Update frontend to connect to ngrok backend"
git push
```

Netlify will automatically build and deploy.

## Build Settings (if needed)

If you need to configure build settings in Netlify:

- **Base directory**: `frontend`
- **Build command**: `npm run build`
- **Publish directory**: `frontend/dist`

## After Deployment

1. Visit https://celebrated-kringle-6416f3.netlify.app
2. Register a new user
3. Test the application!

## Troubleshooting

### Build fails
- Make sure all dependencies are installed: `npm install`
- Check Node version (should be 18+): `node --version`
- Try clearing cache: `rm -rf node_modules package-lock.json && npm install`

### API not connecting
- Check backend is running: https://ad1e5183508b.ngrok-free.app/health
- View ngrok dashboard: http://localhost:4040
- Check browser console for errors

### CORS errors
Backend is already configured for your Netlify domain, but if you see CORS errors:
- Verify backend/server.js includes your Netlify URL
- Make sure ngrok is running
- Check that credentials are included in requests

## Quick Test After Deploy

Try this chat message:
"Schedule a 30 minute meeting with test@example.com next week"

The AI will guide you through the scheduling process!

---

**Your backend is already running and ready!** Just deploy the frontend and you're done! 🚀
