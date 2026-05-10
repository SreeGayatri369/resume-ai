# ResumeAI

AI-powered resume generator that runs 100% in the browser. No backend, no database, no server.

## Features

- 🤖 **AI-Powered** - Uses Groq's Llama 3.3 70B model for professional resume generation
- 📄 **PDF Export** - Download print-ready PDF files
- 📝 **Word Export** - Download editable .docx files
- 📋 **Copy Text** - Copy plain text to paste anywhere
- 🎯 **ATS Optimization** - Get ATS scores and keyword suggestions
- 🎨 **Beautiful UI** - Dark-themed, modern interface
- 🔒 **Privacy First** - Everything runs in your browser
- 🚀 **Zero Setup for Users** - No API key needed for end users
- 💰 **Free Tier** - Groq offers generous free API usage

## Tech Stack

- **Frontend**: Vite + React + TypeScript
- **Styling**: Tailwind CSS
- **AI**: Groq API (Llama 3.3 70B Versatile)
- **PDF**: jsPDF + html2canvas
- **Word**: docx.js
- **Deployment**: Vercel (free tier)

## Quick Start

### 1. Get a Groq API Key (Free)

1. Go to https://console.groq.com
2. Sign up for a free account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key

### 2. Setup Environment

Create a `.env` file in the project root:

```bash
VITE_GROQ_API_KEY=your_groq_api_key_here
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run locally

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## How It Works

1. **Fill in your details** across 5 steps:
   - Personal information
   - Technical skills
   - Work experience
   - Education
   - Projects

2. **Optional AI targeting**:
   - Specify target company (e.g., Google, Meta)
   - Paste job description for keyword optimization
   - Add special notes for AI

3. **Generate** - Click "Generate My Resume" to let AI:
   - Write a compelling professional summary
   - Rewrite experience bullets using STAR format
   - Optimize for ATS with relevant keywords
   - Calculate ATS score and provide tips

4. **Download**:
   - **PDF** - Print-ready, ATS-safe format
   - **Word** - Editable .docx file
   - **Copy Text** - Plain text for quick pasting

## Deployment to Vercel

### Setup Environment Variable

1. Go to your Vercel project settings
2. Navigate to Environment Variables
3. Add: `VITE_GROQ_API_KEY` with your Groq API key
4. Deploy

### Deploy Command

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

The app will be live and users can use it without needing their own API key!

## Why Groq?

- ✅ **Free Tier** - Generous free usage limits
- ✅ **Fast** - Extremely fast inference speeds
- ✅ **No Billing Required** - Free tier doesn't require credit card
- ✅ **Powerful Model** - Llama 3.3 70B is excellent for resume writing
- ✅ **Easy Integration** - Simple REST API

## Project Structure

```
resume-ai/
├── src/
│   ├── components/
│   │   ├── steps/
│   │   │   ├── Step1Personal.tsx
│   │   │   ├── Step2Skills.tsx
│   │   │   ├── Step3Experience.tsx
│   │   │   ├── Step4Education.tsx
│   │   │   └── Step5Projects.tsx
│   │   ├── DownloadButtons.tsx
│   │   ├── ResumePreview.tsx
│   │   ├── SkillTagInput.tsx
│   │   ├── StepBar.tsx
│   │   └── StrengthMeter.tsx
│   ├── lib/
│   │   ├── groq.ts          # Groq API integration
│   │   ├── exportPDF.ts     # PDF generation
│   │   ├── exportWord.ts    # Word document generation
│   │   └── types.ts         # TypeScript types
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── favicon.svg
├── .env                      # Your API key (not committed)
├── .env.example             # Template for API key
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── vercel.json
```

## Privacy & Security

- **API Key**: Stored in environment variables, never exposed to users
- **Data**: All form data stays in the browser, nothing is saved to any database
- **Downloads**: Files are generated client-side and saved directly to user's computer
- **No User Authentication**: No login required, completely anonymous

## Optimized For

- Google / Google DeepMind
- Meta
- Microsoft
- Amazon
- OpenAI
- Anthropic
- Other top tech companies and AI labs

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GROQ_API_KEY` | Your Groq API key | Yes |

## Build for Production

```bash
npm run build
```

The `dist/` folder will contain your production-ready app.

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Groq AI (Llama 3.3 70B)
