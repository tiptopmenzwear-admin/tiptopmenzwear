# Vercel Deployment - Quick Start Guide

## 🚀 Fast Setup (10 minutes)

### Prerequisites
- GitHub account with repository access
- Vercel account (https://vercel.com)
- Supabase project credentials

### Step 1: Prepare Your Repository

1. Ensure all code is pushed to GitHub
   ```bash
   git add .
   git commit -m "Configure for Vercel deployment"
   git push origin main
   ```

2. Verify `.env.example` has all required variables

### Step 2: Deploy Backend API (5 minutes)

1. Go to https://vercel.com/new
2. Click "Select a Git Repository"
3. Find `tiptopmenzwear` → Import
4. **Configure Project:**
   - Framework Preset: `Other`
   - Root Directory: `./server`
   - Build Command: `npm install`
   - Output Directory: (leave empty)

5. **Add Environment Variables** (click "Add Environment Variable"):
   ```
   SUPABASE_URL = your_supabase_url
   SUPABASE_KEY = your_supabase_api_key
   JWT_SECRET = generate_a_random_string_here
   WHATSAPP_API_KEY = your_whatsapp_api_key (optional)
   EMAIL_USER = your_email@gmail.com
   EMAIL_PASSWORD = your_app_password
   ```

6. Click "Deploy"
7. **Copy the deployment URL** (e.g., `https://tiptop-api.vercel.app`)

### Step 3: Deploy Client Frontend (3 minutes)

1. Go to https://vercel.com/new again
2. Import same `tiptopmenzwear` repository
3. **Configure Project:**
   - Framework Preset: `Vite`
   - Root Directory: `./client`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables:**
   ```
   VITE_API_URL = https://tiptop-api.vercel.app (use your backend URL)
   VITE_SUPABASE_URL = your_supabase_url
   VITE_SUPABASE_KEY = your_supabase_api_key
   ```

5. Click "Deploy"
6. **Copy the URL** (e.g., `https://tiptop-client.vercel.app`)

### Step 4: Deploy Admin Dashboard (2 minutes)

1. Go to https://vercel.com/new again
2. Import same `tiptopmenzwear` repository
3. **Configure Project:**
   - Framework Preset: `Vite`
   - Root Directory: `./admin`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables:**
   ```
   VITE_API_URL = https://tiptop-api.vercel.app (use your backend URL)
   VITE_SUPABASE_URL = your_supabase_url
   VITE_SUPABASE_KEY = your_supabase_api_key
   ```

5. Click "Deploy"

### Step 5: Update Backend URLs

1. Go to backend project in Vercel
2. Settings → Environment Variables
3. Add/Update:
   ```
   FRONTEND_URL = https://tiptop-client.vercel.app (client URL)
   ADMIN_URL = https://tiptop-admin.vercel.app (admin URL)
   ```
4. Click "Redeploy" on Deployments tab

## ✅ Testing Your Deployment

1. **Test Backend Health:**
   - Visit: `https://your-backend-url.vercel.app/api/health`
   - Should return: `{"status":"ok","message":"TipTopMenz API is running",...}`

2. **Test Frontend:**
   - Visit: `https://your-client-url.vercel.app`
   - Should load homepage

3. **Test Admin:**
   - Visit: `https://your-admin-url.vercel.app`
   - Should load admin dashboard

## 🔧 Common Issues & Solutions

### Issue: Build Failed
**Solution:**
- Check Build Command matches `vite` setup
- Ensure `npm install` runs successfully
- Check all dependencies in `package.json`

### Issue: API 404 Errors in Frontend
**Solution:**
- Verify `VITE_API_URL` environment variable
- Ensure backend is deployed
- Test `/api/health` endpoint directly

### Issue: CORS Errors
**Solution:**
- Update `FRONTEND_URL` and `ADMIN_URL` in backend
- Redeploy backend after updating
- Verify URLs match exactly (no typos)

### Issue: Environment Variables Not Loading
**Solution:**
- Frontend vars must start with `VITE_`
- Redeploy after adding variables
- Check variable names in code match env vars

## 📚 Environment Variables Reference

### Backend (Server)
```
NODE_ENV=production
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJxxx...
JWT_SECRET=your_secret_key
FRONTEND_URL=https://your-client-domain.vercel.app
ADMIN_URL=https://your-admin-domain.vercel.app
WHATSAPP_API_KEY=xxxx (optional)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### Frontend (Client & Admin)
```
VITE_API_URL=https://your-backend-domain.vercel.app
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_KEY=eyJxxx...
```

## 🎯 Next Steps

1. ✅ Set up monitoring in Vercel dashboard
2. ✅ Add custom domain names
3. ✅ Configure automatic deployments (enabled by default)
4. ✅ Set up error tracking with Sentry or similar
5. ✅ Monitor API performance
6. ✅ Set up database backups

## 📞 Support

- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
- Find logs: Vercel Dashboard → Project → Deployments → Details

---

**You're all set!** Your TIPTOP Menzwear website is now live on Vercel! 🎉
