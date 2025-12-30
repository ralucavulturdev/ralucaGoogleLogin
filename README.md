# Google Login App

A Next.js application with Google Sign-In authentication.

## Features

- User login with Google
- Display user profile (name, email, photo)
- Logout functionality
- Protected routes

## Tech Stack

- Next.js 16
- TypeScript
- Tailwind CSS
- NextAuth.js

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ralucavulturdev/ralucaGoogleLogin
cd ralucaGoogleLogin

2. Install dependencies

npm install

3. Set up environment variables

Create a .env.local file in the root directory.

Option A: Request credentials (I can send you the .env.local)

Contact me to receive the .env.local file and I'll add you as a test user.

Option B: Set up your own Google OAuth

1. Go to https://console.cloud.google.com
2. Click "Select a project" → "New Project" → Enter a name → "Create"
3. In the left sidebar, go to APIs & Services → Google Auth Platform
4. Click "Get Started" and fill in:
  - App name: Google Login App
  - User support email: your email
  - Audience: External
  - Developer contact email: your email
5. Continue through the wizard (defaults are fine)
6. Under "Test users", add your own email address
7. Go to Credentials in the left sidebar
8. Click + Create Credentials → OAuth client ID
9. Select Web application and add:
  - Authorized JavaScript origins: http://localhost:3000
  - Authorized redirect URIs: http://localhost:3000/api/auth/callback/google
10. Click "Create" and copy your Client ID and Client Secret

Then create .env.local:

GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
NEXTAUTH_SECRET=any_random_string_here
NEXTAUTH_URL=http://localhost:3000

4. Run the development server

npm run dev

5. Open the app

Visit http://localhost:3000 in your browser.
```
