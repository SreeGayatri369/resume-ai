import { useState } from 'react'
import StepBar from './components/StepBar'
import Step1Personal from './components/steps/Step1Personal'
import Step2Skills from './components/steps/Step2Skills'
import Step3Experience from './components/steps/Step3Experience'
import Step4Education from './components/steps/Step4Education'
import Step5Projects from './components/steps/Step5Projects'
import ResumePreview from './components/ResumePreview'
import DownloadButtons from './components/DownloadButtons'
import StrengthMeter from './components/StrengthMeter'
import { generateResume } from './lib/groq'
import type { FormData, AIOutput } from './lib/types'

const defaultForm: FormData = {
  personal: { fname:'', lname:'', title:'', email:'', phone:'', linkedin:'', github:'', location:'', targetRole:'', yearsExp:'' },
  skills: { langs:[], frameworks:[], cloud:[], tools:[], aiml:[] },
  experience: [],
  education: [],
  projects: [],
  meta: { targetCompany:'', jobDesc:'', aiNotes:'' },
}

export default function App() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormData>(defaultForm)
  const [aiOutput, setAiOutput] = useState<AIOutput | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const update = (section: keyof FormData, data: unknown) =>
    setForm(f => ({ ...f, [section]: data }))

  async function handleGenerate() {
    setLoading(true)
    setError('')
    try {
      console.log('Starting resume generation...')
      console.log('API Key exists:', !!import.meta.env.VITE_GROQ_API_KEY)
      console.log('Form data:', form)
      
      const result = await generateResume(form)
      console.log('Resume generated successfully:', result)
      
      setAiOutput(result)
      setStep(6)
    } catch (e: unknown) {
      console.error('Generation error:', e)
      const errorMessage = e instanceof Error ? e.message : 'Generation failed. Please try again.'
      console.error('Error message:', errorMessage)
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans">
      <header className="border-b border-white/8 px-6 py-4 flex items-center justify-between sticky top-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-xl">
        <div className="text-xl font-black tracking-tight bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
          resumeAI
        </div>
        <div className="text-xs text-white/40 border border-white/10 px-3 py-1 rounded-full">
          ✦ AI-Powered · Free to Use
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">

        {step === 1 && (
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs bg-emerald-400/10 border border-emerald-400/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AI-Powered · Free · Downloads Locally
            </div>
            <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
              Your resume that gets you into<br />
              <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
                top tech companies
              </span>
            </h1>
            <p className="text-white/50 text-lg max-w-md mx-auto mb-6">
              Fill in your details, let AI craft it, download as PDF or Word instantly.
            </p>
            <div className="flex justify-center gap-2 flex-wrap">
              {['Google','Meta','Microsoft','Amazon','OpenAI','Anthropic'].map(c => (
                <span key={c} className="text-xs text-white/30 border border-white/10 px-3 py-1 rounded-lg">{c}</span>
              ))}
            </div>
          </div>
        )}

        {step < 6 && (
          <StepBar current={step} steps={['Personal','Skills','Experience','Education','Projects']} />
        )}

        {step === 1 && <Step1Personal data={form.personal} onChange={d => update('personal', d)} />}
        {step === 2 && <Step2Skills data={form.skills} onChange={d => update('skills', d)} />}
        {step === 3 && <Step3Experience data={form.experience} onChange={d => update('experience', d)} />}
        {step === 4 && <Step4Education data={form.education} onChange={d => update('education', d)} />}
        {step === 5 && (
          <>
            <Step5Projects data={form.projects} onChange={d => update('projects', d)} />
            <div className="mt-6 p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
              <h3 className="font-bold text-white/80">AI targeting (optional but powerful)</h3>
              <input
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
                placeholder="Target company (e.g. Google, Meta, Amazon...)"
                value={form.meta.targetCompany}
                onChange={e => update('meta', { ...form.meta, targetCompany: e.target.value })}
              />
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500 min-h-[100px] resize-y"
                placeholder="Paste job description for keyword-optimized output..."
                value={form.meta.jobDesc}
                onChange={e => update('meta', { ...form.meta, jobDesc: e.target.value })}
              />
              <input
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
                placeholder="Notes for AI (e.g. emphasize ML research, open source work...)"
                value={form.meta.aiNotes}
                onChange={e => update('meta', { ...form.meta, aiNotes: e.target.value })}
              />
            </div>
          </>
        )}

        {step < 6 && <StrengthMeter form={form} />}

        {step < 6 && (
          <div className="flex justify-between mt-6">
            {step > 1 ? (
              <button onClick={() => setStep(s => s - 1)}
                className="px-6 py-3 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all text-sm">
                ← Back
              </button>
            ) : <div />}

            {step < 5 ? (
              <button onClick={() => setStep(s => s + 1)}
                className="px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all">
                Next →
              </button>
            ) : (
              <button onClick={handleGenerate} disabled={loading}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-sky-600 hover:from-violet-500 hover:to-sky-500 text-white font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-500/20">
                {loading ? '✦ Generating with AI...' : '✦ Generate My Resume'}
              </button>
            )}
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {step === 6 && aiOutput && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-white">Your Resume is Ready ✦</h2>
              <button onClick={() => setStep(5)}
                className="text-sm text-white/40 hover:text-white border border-white/10 px-4 py-2 rounded-xl transition-all">
                ← Edit
              </button>
            </div>
            <DownloadButtons formData={form} aiOutput={aiOutput} />
            <ResumePreview formData={form} aiOutput={aiOutput} />
          </>
        )}

      </main>
    </div>
  )
}
