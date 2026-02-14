# 🔑 API Setup Guide

Complete guide for configuring Google Cloud APIs required by the AI Travel Assistant.

---

## Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Step 1: Create Google Cloud Project](#step-1-create-google-cloud-project)
- [Step 2: Enable Billing](#step-2-enable-billing)
- [Step 3: Enable Required APIs](#step-3-enable-required-apis)
- [Step 4: Create API Key](#step-4-create-api-key)
- [Step 5: Configure Application](#step-5-configure-application)
- [Step 6: Verify Setup](#step-6-verify-setup)
- [API Quotas & Pricing](#api-quotas--pricing)
- [Security Best Practices](#security-best-practices)
- [Troubleshooting](#troubleshooting)

---

## Overview

The AI Travel Assistant requires **7 Google Cloud APIs** and **1 API Key**:

| API | Purpose | Approximate Cost |
|-----|---------|------------------|
| **Gemini API** | AI conversations, route recommendations | Free tier available, then $0.00025/1K chars |
| **Google Maps JavaScript API** | Map rendering and controls | $7/1K map loads |
| **Geocoding API** | Convert addresses to coordinates | $5/1K requests |
| **Places API (New)** | Fetch place details (hours, ratings) | $17/1K requests |
| **Directions API** | Calculate routes between locations | $5/1K requests |
| **Maps Elevation API** | Get altitude data for 3D views | $5/1K requests |
| **Maps Grounding API** | AI-powered place search | Included with Gemini |

**Monthly Free Tier** (approximate):
- $200 Google Cloud credit for new accounts
- Gemini: 1,500 requests/day free
- Maps: $200/month free usage

> **Estimated Cost**: Light usage (~100-500 interactions/month) typically stays within free tier.

---

## Prerequisites

Before you begin:

- ✅ Google Account (Gmail or Google Workspace)
- ✅ Credit/Debit card (for billing verification - **no charges without your approval**)
- ✅ 15-20 minutes of setup time

---

## Step 1: Create Google Cloud Project

### 1.1 Access Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google Account
3. Accept Terms of Service if prompted

### 1.2 Create New Project

1. Click the **project dropdown** in the top navigation bar
2. Click **"NEW PROJECT"**
3. Enter project details:
   ```
   Project Name: AI-Travel-Assistant
   Organization: (Leave as default or select your org)
   Location: (Leave as default)
   ```
4. Click **"CREATE"**
5. Wait 10-30 seconds for project creation
6. **Select your new project** from the dropdown

> 💡 **Tip**: Keep your project ID handy - it looks like `ai-travel-assistant-123456`

---

## Step 2: Enable Billing

**Why billing is required**: Google requires billing verification for API access, even if you stay within free tier. You won't be charged unless you exceed free quotas.

### 2.1 Link Billing Account

1. In Cloud Console, click **☰ Menu** (top-left)
2. Navigate to **Billing** → **Account management**
3. Click **"LINK A BILLING ACCOUNT"** or **"ADD BILLING ACCOUNT"**

### 2.2 Create Billing Account (First Time)

1. Select your country
2. Accept Terms of Service
3. Choose account type:
   - **Individual** for personal projects
   - **Business** for company projects
4. Enter payment details (credit/debit card)
5. Complete verification

### 2.3 Link Project to Billing

1. Return to your project
2. Go to **Billing** → **Account management**
3. Select your billing account from dropdown
4. Click **"SET ACCOUNT"**

> 🛡️ **Protection**: Set up [Budget Alerts](#security-best-practices) to get notified before any charges occur.

---

## Step 3: Enable Required APIs

Enable all 7 APIs in your project:

### Method A: Quick Enable (Recommended)

Use these direct links (replace `YOUR_PROJECT_ID` with your actual project ID):

1. **Gemini API**:
   ```
   https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com?project=YOUR_PROJECT_ID
   ```

2. **Maps JavaScript API**:
   ```
   https://console.cloud.google.com/apis/library/maps-backend.googleapis.com?project=YOUR_PROJECT_ID
   ```

3. **Geocoding API**:
   ```
   https://console.cloud.google.com/apis/library/geocoding-backend.googleapis.com?project=YOUR_PROJECT_ID
   ```

4. **Places API (New)**:
   ```
   https://console.cloud.google.com/apis/library/places-backend.googleapis.com?project=YOUR_PROJECT_ID
   ```

5. **Directions API**:
   ```
   https://console.cloud.google.com/apis/library/directions-backend.googleapis.com?project=YOUR_PROJECT_ID
   ```

6. **Maps Elevation API**:
   ```
   https://console.cloud.google.com/apis/library/elevation-backend.googleapis.com?project=YOUR_PROJECT_ID
   ```

7. **Maps Grounding API**:
   ```
   https://console.cloud.google.com/marketplace/product/google-maps-platform/maps-grounding
   ```

For each link:
- Click **"ENABLE"**
- Wait 5-10 seconds for activation

### Method B: Manual Enable

1. In Cloud Console, go to **☰ Menu** → **APIs & Services** → **Library**
2. Search for each API name
3. Click the API card
4. Click **"ENABLE"**
5. Repeat for all 7 APIs

### 3.1 Verify APIs Are Enabled

1. Go to **☰ Menu** → **APIs & Services** → **Dashboard**
2. Check that all 7 APIs appear in the "Enabled APIs" list

---

## Step 4: Create API Key

### 4.1 Generate Key

1. Go to **☰ Menu** → **APIs & Services** → **Credentials**
2. Click **"+ CREATE CREDENTIALS"** at the top
3. Select **"API key"**
4. A dialog appears with your key: `AIzaSy...` (40 characters)
5. **Copy the key immediately** and save it securely

### 4.2 Restrict API Key (Recommended)

Restricting your key prevents unauthorized usage:

1. Click **"EDIT API KEY"** (or click the key name in the list)
2. Under **"API restrictions"**:
   - Select **"Restrict key"**
   - Check these APIs:
     - ✅ Generative Language API
     - ✅ Maps JavaScript API
     - ✅ Geocoding API
     - ✅ Places API (New)
     - ✅ Directions API
     - ✅ Maps Elevation API
3. Under **"Application restrictions"** (optional):
   - Select **"HTTP referrers (web sites)"**
   - Add: `http://localhost:3000/*` (for development)
   - Add: `https://yourdomain.com/*` (for production)
4. Click **"SAVE"**

> ⚠️ **Important**: If you add referrer restrictions, requests from non-matching origins will fail.

---

## Step 5: Configure Application

### 5.1 Create Environment File

In your project root directory:

```bash
cd TravelAssistant
touch .env.local
```

Edit `.env.local` with your API key:

```env
# .env.local
API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### 5.2 Update App.tsx

Open `App.tsx` and update line 253:

```typescript
// Before:
<APIProvider
  version={'alpha'}
  apiKey={'AIzaSyCYTvt7YMcKjSNTnBa42djlndCeDvZHkr0'}
  solutionChannel={"gmp_aistudio_itineraryapplet_v1.0.0"}>

// After (replace with YOUR key):
<APIProvider
  version={'alpha'}
  apiKey={'AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'}
  solutionChannel={"gmp_aistudio_itineraryapplet_v1.0.0"}>
```

### 5.3 Add to .gitignore

Ensure `.env.local` is in `.gitignore`:

```bash
# Check if already present
grep ".env.local" .gitignore

# If not present, add it:
echo ".env.local" >> .gitignore
```

> 🚨 **Critical**: Never commit API keys to version control!

---

## Step 6: Verify Setup

### 6.1 Start Application

```bash
npm install
npm run dev
```

Access at `http://localhost:3000`

### 6.2 Test Each Feature

**Test 1: Map Loading**
- ✅ 3D map displays Gateway of India
- ✅ No error messages in browser console
- ✅ Satellite imagery visible

**Test 2: Gemini Conversation**
- Click "Connect" button
- Say or type: "Hello"
- ✅ AI responds with voice and text
- ✅ Transcription appears

**Test 3: Place Search**
- Ask: "Find restaurants near Gateway of India"
- ✅ Places appear on map with markers
- ✅ Place details shown (ratings, hours)

**Test 4: Route Calculation**
- Ask: "What's the distance from Gateway of India to Taj Mahal Hotel?"
- ✅ Route displayed on map
- ✅ Distance and duration shown
- ✅ AI recommendations provided

### 6.3 Check for Errors

Open browser Developer Tools (F12) → Console tab:

**Common Setup Success Messages**:
```
✅ Map3D loaded
✅ Connected to Gemini Live API
✅ Places library ready
```

**Common Error Messages** (and fixes):

```javascript
// Error: "RefererNotAllowedMapError"
// Fix: Add your domain to API key restrictions

// Error: "InvalidKeyMapError"
// Fix: Check API key is correct in both .env.local and App.tsx

// Error: "ApiNotActivatedMapError"
// Fix: Enable the specific API mentioned in Google Cloud Console
```

---

## API Quotas & Pricing

### Free Tier Details

**Gemini API**:
- **Free**: 1,500 requests/day (Rate limit: 15 RPM)
- **Paid**: $0.00025 per 1K input characters, $0.00075 per 1K output characters

**Google Maps Platform**:
- **Monthly Credit**: $200 free usage
- Coverage: ~28,000 map loads OR ~40,000 geocoding requests OR ~11,000 place details requests per month

### Typical Usage Estimates

**Light Usage** (100 interactions/month):
- Gemini: ~300 requests
- Maps loads: ~100
- Geocoding: ~200
- Place Details: ~150
- Directions: ~50
- **Total Cost**: **$0** (within free tier)

**Medium Usage** (1,000 interactions/month):
- **Total Cost**: ~$5-15/month

**Heavy Usage** (10,000 interactions/month):
- **Total Cost**: ~$50-150/month

### Setting Budget Alerts

1. Go to **☰ Menu** → **Billing** → **Budgets & alerts**
2. Click **"CREATE BUDGET"**
3. Configure:
   ```
   Name: API Cost Alert
   Budget amount: $10
   Alert thresholds: 50%, 90%, 100%
   ```
4. Add your email for notifications
5. Click **"FINISH"**

---

## Security Best Practices

### Protect Your API Key

**✅ Do**:
- Store in environment variables (`.env.local`)
- Add `.env.local` to `.gitignore`
- Use API key restrictions
- Rotate keys periodically (every 90 days)
- Monitor usage regularly

**❌ Don't**:
- Commit keys to Git repositories
- Share keys in public forums/chats
- Expose keys in client-side code (when possible)
- Use same key across multiple projects
- Leave keys unrestricted

### Key Rotation

To rotate your API key:

1. **Create New Key**:
   - Go to **Credentials** → **CREATE CREDENTIALS** → **API key**
   - Copy new key

2. **Update Application**:
   ```bash
   # Update .env.local
   API_KEY=NEW_KEY_HERE

   # Update App.tsx
   apiKey={'NEW_KEY_HERE'}
   ```

3. **Test Application**:
   ```bash
   npm run dev
   # Verify everything works
   ```

4. **Delete Old Key**:
   - Go to **Credentials**
   - Click trash icon next to old key
   - Confirm deletion

### Monitoring Usage

**View API Usage**:
1. Go to **☰ Menu** → **APIs & Services** → **Dashboard**
2. Click any API to see usage graphs
3. Check for:
   - Unusual spikes (potential abuse)
   - Error rates (configuration issues)
   - Quota approaching limits

**Set Up Alerts**:
1. Go to **Monitoring** → **Alerting**
2. Create alerts for:
   - API error rate > 5%
   - Daily requests > expected baseline
   - Quota usage > 80%

---

## Troubleshooting

### Issue: "API key not valid"

**Symptoms**: Map doesn't load, 403 errors in console

**Solutions**:
1. **Check key format**: Should be 39-40 characters starting with `AIzaSy`
2. **Verify key is enabled**: Go to **Credentials**, check key status
3. **Wait for propagation**: New keys take 5-10 minutes to activate
4. **Check restrictions**: Temporarily remove restrictions to test
5. **Verify billing**: Ensure billing account is linked and active

### Issue: "This API project is not authorized to use this API"

**Symptoms**: Specific feature fails (e.g., route calculation works but place search doesn't)

**Solutions**:
1. Go to **APIs & Services** → **Library**
2. Search for the failing API
3. Click **"ENABLE"** if not enabled
4. Wait 2-3 minutes for activation
5. Clear browser cache and reload

### Issue: "RefererNotAllowedMapError"

**Symptoms**: Map loads on localhost but fails on deployed site

**Solutions**:
1. Go to **Credentials** → Edit your API key
2. Under **Application restrictions** → **HTTP referrers**
3. Add your production domain: `https://yourdomain.com/*`
4. Add both `www` and non-`www` versions if needed
5. Click **SAVE**
6. Wait 5 minutes for changes to propagate

### Issue: "Daily quota exceeded"

**Symptoms**: App stops working after heavy usage

**Solutions**:
1. **Check usage**: **Dashboard** → View which API hit limits
2. **Increase quota**:
   - Go to **Quotas** page
   - Select the API
   - Click **"EDIT QUOTAS"**
   - Request increase
3. **Optimize usage**:
   - Cache geocoding results
   - Batch requests when possible
   - Implement debouncing for user input

### Issue: "Billing account required"

**Symptoms**: APIs don't work even though enabled

**Solutions**:
1. Go to **Billing** → **Account management**
2. Verify billing account is linked
3. Check card is valid (not expired)
4. Complete any pending verifications

### Issue: Environment variable not loading

**Symptoms**: `process.env.API_KEY` is undefined

**Solutions**:
1. **Check filename**: Must be `.env.local` (not `.env` or `env.local`)
2. **Check location**: Must be in project root (same level as `package.json`)
3. **Restart dev server**:
   ```bash
   # Stop server (Ctrl+C)
   npm run dev  # Restart
   ```
4. **Check Vite config**: Environment variables in Vite use `import.meta.env.VITE_*` prefix
   - Update to use `VITE_API_KEY` if needed

---

## Advanced Configuration

### Using Different Keys for Different APIs

For better security, you can use separate keys:

```env
# .env.local
GEMINI_API_KEY=AIzaSyXXX...
MAPS_API_KEY=AIzaSyYYY...
```

Then update code to use appropriate keys.

### Rate Limiting

Implement client-side rate limiting:

```typescript
// lib/rate-limiter.ts
class RateLimiter {
  private queue: Array<() => Promise<any>> = [];
  private processing = false;

  async add<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await fn();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });

      if (!this.processing) {
        this.process();
      }
    });
  }

  private async process() {
    this.processing = true;
    while (this.queue.length > 0) {
      const fn = this.queue.shift();
      if (fn) {
        await fn();
        await new Promise(resolve => setTimeout(resolve, 100)); // 100ms delay
      }
    }
    this.processing = false;
  }
}
```

### Cost Optimization Tips

1. **Cache Results**: Store geocoding/place details locally
2. **Debounce Input**: Wait for user to stop typing before API calls
3. **Optimize Map Loads**: Lazy-load map component
4. **Use Static Maps**: For non-interactive displays
5. **Batch Requests**: Combine multiple queries when possible

---

## Additional Resources

- **Google Maps Platform Documentation**: https://developers.google.com/maps/documentation
- **Gemini API Documentation**: https://ai.google.dev/docs
- **Pricing Calculator**: https://cloud.google.com/products/calculator
- **Cloud Console**: https://console.cloud.google.com
- **Support**: https://cloud.google.com/support

---

**Questions or Issues?** See the main [README.md](../README.md) or [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
