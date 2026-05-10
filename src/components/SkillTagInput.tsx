import { useState } from 'react'

interface Props {
  label: string
  hint: string
  tags: string[]
  onChange: (tags: string[]) => void
}

export default function SkillTagInput({ label, hint, tags, onChange }: Props) {
  const [input, setInput] = useState('')

  function add(val: string) {
    const clean = val.replace(/,$/, '').trim()
    if (clean && !tags.includes(clean)) onChange([...tags, clean])
    setInput('')
  }

  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">{label}</label>
      <div className="flex flex-wrap gap-2 bg-white/5 border border-white/10 rounded-xl p-3 min-h-[48px] cursor-text focus-within:border-violet-500 transition-colors"
        onClick={() => document.getElementById(`input-${label}`)?.focus()}>
        {tags.map(t => (
          <span key={t} className="inline-flex items-center gap-1.5 bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs px-3 py-1 rounded-lg font-medium">
            {t}
            <button onClick={() => onChange(tags.filter(x => x !== t))} className="text-violet-400 hover:text-white text-base leading-none">×</button>
          </span>
        ))}
        <input
          id={`input-${label}`}
          className="bg-transparent border-none outline-none text-sm text-white placeholder-white/30 min-w-[120px] flex-1"
          placeholder={tags.length === 0 ? hint : 'Add more...'}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(input) }
            if (e.key === 'Backspace' && !input) onChange(tags.slice(0, -1))
          }}
          onBlur={() => input.trim() && add(input)}
        />
      </div>
      <p className="text-xs text-white/25 mt-1.5">{hint}</p>
    </div>
  )
}
