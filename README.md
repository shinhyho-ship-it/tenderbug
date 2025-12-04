This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Environment Variables

Create a `.env.local` file in the root directory with the following Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
SAM_API_KEY=SAM-d2d68918-9d59-4cd4-9fcc-a20a4411829e

# Optional: Enable detailed SAM.gov API response logging (development only)
DEBUG_SAM_API=true
```

**Note:** 
- Firebase configuration is optional. The app will build and run successfully even if these environment variables are not set. Auth and Firestore features will only be available when properly configured.
- `SAM_API_KEY` is required for fetching tender/contract opportunity data from SAM.gov API. The app will throw an error when calling `fetchTenders()` if this key is not set.
- `DEBUG_SAM_API=true` enables detailed logging of SAM.gov API responses in development mode. This is useful for debugging and understanding the API response structure.

### Development Server

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Features

### Tender Search and Display
- Search government contract opportunities from SAM.gov
- Filter by region/state, sector/NAICS code
- Sort by posting date and deadline
- View detailed information including:
  - Contract opportunity type
  - Department/Agency
  - Office location
  - Classification (Set Aside, Product Service Code, NAICS)
  - Contact information
  - Attachments/Links
- Expandable details section for each tender

### Authentication
- Firebase Authentication integration
- Google Sign-In support
- User profile management

### API Integration
- SAM.gov Get Opportunities Public API v2
- Server-side API routes for secure API key handling
- 24-hour caching to minimize API calls (respects rate limits)
- Client-side caching for improved performance

## Debugging

### Check API Response Fields
To inspect the actual SAM.gov API response structure:

```bash
node check-api-fields.js
```

This script will fetch a sample tender and display all available fields from the API response.

### Enable Detailed Logging
Set `DEBUG_SAM_API=true` in `.env.local` to enable detailed API response logging in the development server console.

### Bypass Cache
Add `?noCache=true` to API requests in development mode to bypass the cache and fetch fresh data from SAM.gov.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

### Prerequisites

Before deploying to Vercel, ensure you have:

1. **GitHub Account**: Your code should be pushed to a GitHub repository
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com) (free tier available)
3. **Environment Variables**: Prepare all required environment variables (see below)

### Environment Variables

The following environment variables need to be configured in Vercel:

#### Required Variables

| Variable Name | Description | Example |
|--------------|-------------|---------|
| `SAM_API_KEY` | SAM.gov API key for fetching tender data | `SAM-d2d68918-9d59-4cd4-9fcc-a20a4411829e` |

#### Optional Variables (Firebase Authentication)

| Variable Name | Description | Example |
|--------------|-------------|---------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API Key | `AIza...` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain | `your-project.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase Project ID | `your-project-id` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket | `your-project.appspot.com` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase Messaging Sender ID | `123456789` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase App ID | `1:123456789:web:abc123` |

**Note:**
- `SAM_API_KEY` is **required** for the app to function properly. Without it, API calls to fetch tenders will fail.
- Firebase variables are **optional**. The app will build and run without them, but authentication features will not be available.
- All `NEXT_PUBLIC_*` variables are exposed to the browser. Do not put sensitive server-side secrets in these variables.

### Step-by-Step Deployment Guide

#### Step 1: Push Code to GitHub

1. Initialize git repository (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub and push your code:
   ```bash
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

#### Step 2: Import Project to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository:
   - Select your repository from the list
   - Click **"Import"**

#### Step 3: Configure Project Settings

1. **Framework Preset**: Vercel should auto-detect Next.js. Verify it shows "Next.js"
2. **Root Directory**: Leave as default (`.`)
3. **Build Command**: Leave as default (`npm run build`)
4. **Output Directory**: Leave as default (`.next`)
5. **Install Command**: Leave as default (`npm install`)

#### Step 4: Add Environment Variables

1. In the project configuration page, scroll to **"Environment Variables"** section
2. Add each environment variable:
   - Click **"Add"** for each variable
   - Enter the variable name (e.g., `SAM_API_KEY`)
   - Enter the variable value
   - Select environments: **Production**, **Preview**, and **Development** (or as needed)
   - Click **"Save"**

3. Add all required and optional variables:
   ```
   SAM_API_KEY (Required)
   NEXT_PUBLIC_FIREBASE_API_KEY (Optional)
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN (Optional)
   NEXT_PUBLIC_FIREBASE_PROJECT_ID (Optional)
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET (Optional)
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID (Optional)
   NEXT_PUBLIC_FIREBASE_APP_ID (Optional)
   ```

#### Step 5: Deploy

1. Click **"Deploy"** button
2. Wait for the build to complete (usually 2-5 minutes)
3. Once deployment is successful, you'll see:
   - ✅ Build successful
   - A live URL (e.g., `https://your-project.vercel.app`)

#### Step 6: Verify Deployment

1. Visit your deployment URL
2. Test the landing page: `/landing`
3. Test the search functionality: `/search`
4. If Firebase is configured, test authentication features

### Post-Deployment Checklist

- [ ] All environment variables are set correctly
- [ ] Build completed without errors
- [ ] Landing page loads correctly
- [ ] Search functionality works (requires `SAM_API_KEY`)
- [ ] Authentication works (if Firebase is configured)
- [ ] Images and assets load correctly
- [ ] Mobile responsive design works

### Troubleshooting

#### Build Fails

1. **Check build logs** in Vercel dashboard for specific errors
2. **Verify environment variables** are set correctly
3. **Check Node.js version**: Vercel uses Node.js 20.x by default (compatible with Next.js 16)
4. **Verify dependencies**: Ensure `package.json` has all required dependencies

#### API Errors After Deployment

1. **Verify `SAM_API_KEY`** is set in Vercel environment variables
2. **Check API key format**: Should start with `SAM-`
3. **Test API key locally** before deploying

#### Firebase Authentication Not Working

1. **Verify all Firebase environment variables** are set
2. **Check Firebase console** for authorized domains:
   - Add your Vercel domain (e.g., `your-project.vercel.app`) to authorized domains
   - Add your custom domain if using one
3. **Verify Firebase project settings** match the environment variables

#### Images/Assets Not Loading

1. **Check `public` folder** is included in the repository
2. **Verify file paths** use absolute paths starting with `/` (e.g., `/logo_tenderbug.png`)
3. **Clear browser cache** and hard refresh

### Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Navigate to **"Domains"** section
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for SSL certificate to be issued (automatic)

### Continuous Deployment

Vercel automatically deploys:
- **Production**: Every push to `main` branch
- **Preview**: Every push to other branches or pull requests

Each deployment gets a unique URL, making it easy to test changes before merging.

### Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/app/building-your-application/deploying)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
