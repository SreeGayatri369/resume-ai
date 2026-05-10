# Quick Start Guide

## Get Running in 3 Steps

### 1. Get Your Free Groq API Key

1. Visit https://console.groq.com
2. Sign up for a free account (no credit card required)
3. Go to API Keys section
4. Click "Create API Key"
5. Copy your API key

### 2. Setup Project

```bash
cd C:\resume-ai
```

Create a `.env` file in the project root:

```bash
VITE_GROQ_API_KEY=your_groq_api_key_here
```

Replace `your_groq_api_key_here` with the API key you copied.

### 3. Install & Run

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## First Use

1. **Fill in your information** across the 5 steps
2. **Click "Generate My Resume"** to let AI optimize it
3. **Download** as PDF or Word, or copy as text

No API key input needed for users! 🎉

## Tips for Best Results

- ✅ Be specific with achievements (numbers, metrics, impact)
- ✅ Paste a job description for keyword optimization
- ✅ Mention target company for tailored output
- ✅ Fill in all sections for higher ATS score

## Deploy to Vercel (Share with Others)

### 1. Setup Vercel Environment Variable

When deploying to Vercel, add your Groq API key as an environment variable:

1. Go to Vercel project settings
2. Navigate to "Environment Variables"
3. Add variable:
   - Name: `VITE_GROQ_API_KEY`
   - Value: Your Groq API key
4. Save

### 2. Deploy

```bash
npm install -g vercel
vercel --prod
```

Now anyone can use your deployed app without needing their own API key!

## Why Groq?

- ✅ **Free Tier** - No credit card required
- ✅ **Fast** - Lightning-fast AI responses
- ✅ **Powerful** - Llama 3.3 70B model
- ✅ **Simple** - Easy to integrate

## Build for Production

```bash
npm run build
```

The `dist/` folder will contain your production-ready app.

## Troubleshooting

**API Key Error?**
- Make sure you created the `.env` file in the project root
- Check the API key is correct (starts with `gsk_`)
- Verify the variable name is exactly `VITE_GROQ_API_KEY`

**Build Errors?**
- Delete `node_modules` and run `npm install` again
- Make sure you're using Node.js 18 or higher

**PDF/Word Not Downloading?**
- Check browser console for errors
- Try a different browser (Chrome/Edge recommended)

**Deployment Issues?**
- Make sure you added the environment variable in Vercel
- Redeploy after adding environment variables

---

Enjoy building your perfect resume! 🚀
