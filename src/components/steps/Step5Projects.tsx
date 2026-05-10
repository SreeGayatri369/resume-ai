import type { Project } from '../../lib/types'

interface Props {
  data: Project[]
  onChange: (data: Project[]) => void
}

export default function Step5Projects({ data, onChange }: Props) {
  const add = () => onChange([...data, { id: Date.now().toString(), name: '', tech: '', url: '', stats: '', desc: '' }])
  const remove = (id: string) => onChange(data.filter(p => p.id !== id))
  const update = (id: string, field: keyof Project, value: string) =>
    onChange(data.map(p => p.id === id ? { ...p, [field]: value } : p))

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white/90">Projects</h2>
      {data.map(proj => (
        <div key={proj.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 relative">
          <button onClick={() => remove(proj.id)}
            className="absolute top-4 right-4 text-white/30 hover:text-red-400 text-xl leading-none">
            ×
          </button>
          <div className="grid grid-cols-2 gap-4">
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Project Name *"
              value={proj.name}
              onChange={e => update(proj.id, 'name', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Tech Stack (e.g. React, Node.js, AWS)"
              value={proj.tech}
              onChange={e => update(proj.id, 'tech', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="GitHub URL or Live Demo"
              value={proj.url}
              onChange={e => update(proj.id, 'url', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Stats (e.g. 1K+ stars, 10K users)"
              value={proj.stats}
              onChange={e => update(proj.id, 'stats', e.target.value)}
            />
            <textarea
              className="col-span-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500 min-h-[100px] resize-y"
              placeholder="Project description and impact"
              value={proj.desc}
              onChange={e => update(proj.id, 'desc', e.target.value)}
            />
          </div>
        </div>
      ))}
      <button onClick={add}
        className="w-full border-2 border-dashed border-white/20 hover:border-violet-500/50 rounded-2xl py-6 text-white/40 hover:text-violet-400 transition-all text-sm font-semibold">
        + Add Project
      </button>
    </div>
  )
}
