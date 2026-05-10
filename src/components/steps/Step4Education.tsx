import type { Education } from '../../lib/types'

interface Props {
  data: Education[]
  onChange: (data: Education[]) => void
}

export default function Step4Education({ data, onChange }: Props) {
  const add = () => onChange([...data, { id: Date.now().toString(), degree: '', institution: '', year: '', gpa: '', extra: '' }])
  const remove = (id: string) => onChange(data.filter(e => e.id !== id))
  const update = (id: string, field: keyof Education, value: string) =>
    onChange(data.map(e => e.id === id ? { ...e, [field]: value } : e))

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white/90">Education</h2>
      {data.map(edu => (
        <div key={edu.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 relative">
          <button onClick={() => remove(edu.id)}
            className="absolute top-4 right-4 text-white/30 hover:text-red-400 text-xl leading-none">
            ×
          </button>
          <div className="grid grid-cols-2 gap-4">
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Degree (e.g. B.S. Computer Science) *"
              value={edu.degree}
              onChange={e => update(edu.id, 'degree', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Institution *"
              value={edu.institution}
              onChange={e => update(edu.id, 'institution', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Year (e.g. 2020)"
              value={edu.year}
              onChange={e => update(edu.id, 'year', e.target.value)}
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="GPA (optional)"
              value={edu.gpa}
              onChange={e => update(edu.id, 'gpa', e.target.value)}
            />
            <input
              className="col-span-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
              placeholder="Honors, coursework, or activities (optional)"
              value={edu.extra}
              onChange={e => update(edu.id, 'extra', e.target.value)}
            />
          </div>
        </div>
      ))}
      <button onClick={add}
        className="w-full border-2 border-dashed border-white/20 hover:border-violet-500/50 rounded-2xl py-6 text-white/40 hover:text-violet-400 transition-all text-sm font-semibold">
        + Add Education
      </button>
    </div>
  )
}
