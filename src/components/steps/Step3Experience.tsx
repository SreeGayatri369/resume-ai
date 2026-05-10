import type { Experience } from '../../lib/types'

interface Props {
  data: Experience[]
  onChange: (data: Experience[]) => void
}

export default function Step3Experience({ data, onChange }: Props) {
  const add = () => onChange([...data, { id: Date.now().toString(), title: '', company: '', start: '', end: '', desc: '' }])
  const remove = (id: string) => onChange(data.filter(e => e.id !== id))
  const update = (id: string, field: keyof Experience, value: string) =>
    onChange(data.map(e => e.id === id ? { ...e, [field]: value } : e))

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white/90">Work Experience</h2>
      {data.map(exp => (
        <div key={exp.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 relative">
          <button onClick={() => remove(exp.id)}
            className="absolute top-4 right-4 text-white/30 hover:text-red-400 text-xl leading-none">
            ×
          </button>
          <div className="grid grid-cols-2 gap-4">
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Job Title *"
              value={exp.title}
              onChange={e => update(exp.id, 'title', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Company *"
              value={exp.company}
              onChange={e => update(exp.id, 'company', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Start Date (e.g. Jan 2022)"
              value={exp.start}
              onChange={e => update(exp.id, 'start', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="End Date (or 'Present')"
              value={exp.end}
              onChange={e => update(exp.id, 'end', e.target.value)}
            />
            <textarea
              className="col-span-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500 min-h-[120px] resize-y"
              placeholder="Key achievements and responsibilities (AI will rewrite these into STAR format bullets)"
              value={exp.desc}
              onChange={e => update(exp.id, 'desc', e.target.value)}
            />
          </div>
        </div>
      ))}
      <button onClick={add}
        className="w-full border-2 border-dashed border-white/20 hover:border-violet-500/50 rounded-2xl py-6 text-white/40 hover:text-violet-400 transition-all text-sm font-semibold">
        + Add Experience
      </button>
    </div>
  )
}
