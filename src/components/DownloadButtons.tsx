import { useState } from 'react'
import { downloadPDF } from '../lib/exportPDF'
import { downloadWord } from '../lib/exportWord'
import type { FormData, AIOutput } from '../lib/types'

interface Props {
  formData: FormData
  aiOutput: AIOutput
}

export default function DownloadButtons({ formData, aiOutput }: Props) {
  const [pdfLoading, setPdfLoading] = useState(false)
  const [wordLoading, setWordLoading] = useState(false)

  const name = `${formData.personal.fname}_${formData.personal.lname}_Resume`
    .replace(/\s+/g, '_').toLowerCase()

  async function handlePDF() {
    setPdfLoading(true)
    try { await downloadPDF('resume-preview', `${name}.pdf`) }
    catch (e) { console.error(e) }
    finally { setPdfLoading(false) }
  }

  async function handleWord() {
    setWordLoading(true)
    try { await downloadWord(formData, aiOutput, `${name}.docx`) }
    catch (e) { console.error(e) }
    finally { setWordLoading(false) }
  }

  async function handleCopy() {
    const el = document.getElementById('resume-preview')
    if (el) await navigator.clipboard.writeText(el.innerText)
    alert('Resume text copied to clipboard!')
  }

  const atsColor = aiOutput.ats_score >= 80 ? 'emerald' : aiOutput.ats_score >= 60 ? 'amber' : 'red'

  return (
    <div className="mb-6 p-6 bg-gradient-to-r from-violet-500/10 to-sky-500/10 border border-violet-500/20 rounded-2xl">
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-${atsColor}-500/15 text-${atsColor}-400 border border-${atsColor}-500/20`}>
          ATS Score: {aiOutput.ats_score}%
        </span>
        {aiOutput.ats_keywords?.slice(0,5).map(k => (
          <span key={k} className="text-xs px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-white/50">{k}</span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3">
        <button onClick={handlePDF} disabled={pdfLoading}
          className="flex flex-col items-center gap-2 p-4 bg-[#0a0a0f] border border-white/10 hover:border-red-400/40 rounded-xl transition-all group disabled:opacity-50">
          <span className="text-2xl group-hover:scale-110 transition-transform">📄</span>
          <span className="text-sm font-semibold">{pdfLoading ? 'Generating...' : 'Download PDF'}</span>
          <span className="text-xs text-white/30">ATS-safe · Print-ready</span>
        </button>
        <button onClick={handleWord} disabled={wordLoading}
          className="flex flex-col items-center gap-2 p-4 bg-[#0a0a0f] border border-white/10 hover:border-sky-400/40 rounded-xl transition-all group disabled:opacity-50">
          <span className="text-2xl group-hover:scale-110 transition-transform">📝</span>
          <span className="text-sm font-semibold">{wordLoading ? 'Generating...' : 'Download Word'}</span>
          <span className="text-xs text-white/30">.docx · Editable</span>
        </button>
        <button onClick={handleCopy}
          className="flex flex-col items-center gap-2 p-4 bg-[#0a0a0f] border border-white/10 hover:border-emerald-400/40 rounded-xl transition-all group">
          <span className="text-2xl group-hover:scale-110 transition-transform">📋</span>
          <span className="text-sm font-semibold">Copy Text</span>
          <span className="text-xs text-white/30">Paste anywhere</span>
        </button>
      </div>
      {aiOutput.tips?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-xs text-white/40 mb-2">AI Tips to strengthen further:</p>
          {aiOutput.tips.map((tip, i) => (
            <p key={i} className="text-xs text-white/60">• {tip}</p>
          ))}
        </div>
      )}
    </div>
  )
}
