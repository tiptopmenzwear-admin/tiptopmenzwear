# TIPTOP Menzwear - Vercel Deployment Guide

## Project Structure
This is a monorepo with three separate deployments:
- **Client** (`/client`) - Customer-facing frontend
- **Admin** (`/admin`) - Admin dashboard
- **Server** (`/server`) - Backend API

## Pre-Deployment Checklist

1. **Create Vercel Account** (if not already have one)
   - Visit https://vercel.com
   - Sign up with GitHub

2. **Prepare GitHub Repository**
   - Push all code to GitHub
   - Ensure repository is public or private but accessible

3. **Environment Variables Setup**
   - Copy `.env.example` to understand required variables
   - Gather all credentials:
     - Supabase URL and API Key
     - JWT secret
     - WhatsApp API key (if using)
     - Email credentials

## Deployment Steps

### Option 1: Deploy Backend (Server) First

1. **Create Backend Project**
   - Go to https://vercel.com/new
   - Import GitHub repository
   - Select `server` folder as root
   - Framework: Node.js
   - Build Command: `npm install`
   - Output Directory: (leave empty)
   - Environment Variables: Add from `.env.example`

2. **Environment Variables to Add:**
   ```
   SUPABASE_URL
   SUPABASE_KEY
   JWT_SECRET
   WHATSAPP_API_KEY (optional)
   EMAIL_USER
   EMAIL_PASSWORD
   FRONTEND_URL (can be added later after deploying frontend)
   ADMIN_URL (can be added later after deploying admin)
   ```

3. **Deploy and Note the URL**
   - After deployment, note the backend URL (e.g., `https://tiptop-api.vercel.app`)

### Option 2: Deploy Client Frontend

1. **Create Frontend Project**
   - Go to https://vercel.com/new
   - Import same GitHub repository
   - Select `client` folder as root
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Environment Variables:
     ```
     VITE_API_URL=https://your-backend-url.vercel.app
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_KEY=your_supabase_anon_key
     ```

2. **Deploy and Note the URL**
   - After deployment, note the frontend URL

### Option 3: Deploy Admin Dashboard

1. **Create Admin Project**
   - Go to https://vercel.com/new
   - Import same GitHub repository
   - Select `admin` folder as root
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Environment Variables:
     ```
     VITE_API_URL=https://your-backend-url.vercel.app
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_KEY=your_supabase_anon_key
     ```

## Update Backend URLs

After deploying frontend and admin, go back to backend project:
1. Settings → Environment Variables
2. Update:
   - `FRONTEND_URL` = Client URL
   - `ADMIN_URL` = Admin URL
3. Redeploy to apply changes

## Important Notes

### CORS Configuration
- Server is configured to allow:
  - `process.env.FRONTEND_URL`
  - `process.env.ADMIN_URL`
  - `http://localhost:5173` (dev)
  - `http://localhost:5174` (dev)

### API Endpoints
All API endpoints are under `/api/`:
- `/api/products` - Product management
- `/api/orders` - Order management
- `/api/users` - User management
- `/api/auth` - Authentication
- `/api/admin` - Admin routes
- `/api/health` - Health check

### Frontend Configuration
Frontends need environment variables starting with `VITE_`:
- `VITE_API_URL` - Backend API URL
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_KEY` - Supabase anon key

### Custom Domain Names
To add custom domains:
1. Go to project Settings
2. Domains section
3. Add your custom domain
4. Configure DNS records with your domain registrar

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### Environment Variables Not Working
- Ensure variable names match what code expects
- For frontend: prefix with `VITE_`
- Redeploy after adding/updating variables

### CORS Errors
- Check `FRONTEND_URL` and `ADMIN_URL` in backend settings
- Ensure URLs match exactly (with or without trailing slash)

### API Connection Issues
- Update `VITE_API_URL` in frontend projects
- Test `/api/health` endpoint
- Check backend logs in Vercel dashboard

## Database & Services

### Supabase
- Create account at https://supabase.com
- Create new project
- Get URL and API key
- Set up database tables and policies
- Add Row Level Security (RLS) as needed

### Email Service
- Gmail: Use app password (2FA enabled)
- Other services: Configure accordingly

### WhatsApp
- Set up WhatsApp Business API
- Get API key from provider

## Monitoring & Logs

1. **Vercel Dashboard**
   - Monitor deployments
   - View real-time logs
   - Check function execution times

2. **Environment Variables**
   - Settings → Environment Variables
   - Ensure all required vars are set

3. **Redeploy**
   - To apply configuration changes
   - Go to Deployments → More options → Redeploy

## Next Steps

1. Test API endpoints after deployment
2. Set up custom domain names
3. Configure monitoring and analytics
4. Set up CI/CD for automatic deployments
5. Configure database backups
6. Monitor performance metrics
