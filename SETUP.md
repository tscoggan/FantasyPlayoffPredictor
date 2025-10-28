# Yahoo Fantasy Playoff Probabilities - Setup Guide

This application calculates playoff probabilities for Yahoo Fantasy Football leagues using Monte Carlo simulations.

## Yahoo OAuth Setup

To use this application, you need to set up Yahoo OAuth credentials:

### Step 1: Create a Yahoo Developer App

1. Go to [Yahoo Developer Network](https://developer.yahoo.com/apps/)
2. Sign in with your Yahoo account
3. Click "Create an App" or select an existing app

### Step 2: Configure Your App

In your Yahoo app settings:

1. **App Name**: Choose any name (e.g., "Fantasy Playoff Calculator")
2. **Application Type**: Select "Web Application"
3. **Redirect URI(s)**: Add your callback URL
   - For Replit: Check your app's redirect URI at `/api/auth/setup-info`
   - Example: `https://your-repl-name.replit.dev/api/auth/yahoo/callback`
4. **API Permissions**: Select "Fantasy Sports" and enable read access

### Step 3: Get Your Credentials

After creating/configuring your app:

1. Copy the **Client ID** (Consumer Key)
2. Copy the **Client Secret** (Consumer Secret)

### Step 4: Set Environment Variables in Replit

1. Open the **Secrets** tab in Replit (lock icon in left sidebar)
2. Add the following secrets:
   - `YAHOO_CLIENT_ID`: Your Yahoo app's Client ID
   - `YAHOO_CLIENT_SECRET`: Your Yahoo app's Client Secret
3. The `SESSION_SECRET` should already be set

### Step 5: Verify Setup

1. Visit `/api/auth/setup-info` in your browser to verify configuration
2. Click "Connect with Yahoo" on the home page
3. Authorize the app with your Yahoo account

## How It Works

1. **OAuth Authentication**: Users authenticate via Yahoo OAuth 2.0
2. **League Selection**: App fetches all fantasy leagues for the authenticated user
3. **Data Collection**: Retrieves team standings, records, and statistics
4. **Monte Carlo Simulation**: Runs 10,000 simulations of remaining games
5. **Probability Calculation**: Computes playoff chances based on simulation results
6. **Clinching Scenarios**: Calculates magic numbers and elimination numbers

## Features

- Real-time playoff probability calculations
- Team strength analysis based on performance metrics
- Magic numbers (wins needed to clinch)
- Elimination numbers (losses until elimination)
- Detailed scenario breakdowns
- Support for 4, 6, and 8-team playoff formats

## Technical Stack

- **Frontend**: React, TypeScript, Wouter, TanStack Query
- **Backend**: Express, TypeScript
- **APIs**: Yahoo Fantasy Sports API
- **Simulation**: Custom Monte Carlo engine with team strength modeling

## Troubleshooting

### "Invalid client_id" Error

- Verify your Yahoo app Client ID is correct
- Ensure redirect URI in Yahoo app matches your Replit URL
- Check that API permissions include Fantasy Sports

### "Token expired" Error

- Re-authenticate by clicking "Connect with Yahoo"
- Token refresh happens automatically for active sessions

### No Leagues Showing

- Ensure you're logged into Yahoo with an account that has fantasy leagues
- Verify the leagues are for the current NFL season
- Check that you have proper API permissions enabled

## Support

For issues or questions:
1. Check `/api/auth/setup-info` for configuration status
2. Review server logs for detailed error messages
3. Verify Yahoo app settings match this guide
