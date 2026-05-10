import type { PersonalInfo } from '../../lib/types'

interface Props {
  data: PersonalInfo
  onChange: (data: PersonalInfo) => void
}

export default function Step1Personal({ data, onChange }: Props) {
  const update = (field: keyof PersonalInfo, value: string) =>
    onChange({ ...data, [field]: value })

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-6 text-white/90">Personal Information</h2>
      <div className="grid grid-cols-2 gap-4">
        <input
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
          placeholder="First Name *"
          value={data.fname}
          onChange={e => update('fname', e.target.value)}
        />
        <input
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
          placeholder="Last Name *"
          value={data.lname}
          onChange={e => update('lname', e.target.value)}
        />
        <input
          className="col-span-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
          placeholder="Professional Title (e.g. Senior Software Engineer) *"
          value={data.title}
          onChange={e => update('title', e.target.value)}
        />
        <input
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
          placeholder="Email *"
          type="email"
          value={data.email}
          onChange={e => update('email', e.target.value)}
        />
        <input
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
          placeholder="Phone"
          value={data.phone}
          onChange={e => update('phone', e.target.value)}
        />
        <input
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
          placeholder="LinkedIn URL"
          value={data.linkedin}
          onChange={e => update('linkedin', e.target.value)}
        />
        <input
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
          placeholder="GitHub URL"
          value={data.github}
          onChange={e => update('github', e.target.value)}
        />
        <input
          className="col-span-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500"
          placeholder="Location (e.g. San Francisco, CA)"
          value={data.location}
          onChange={e => update('location', e.target.value)}
        />
        <select
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500"
          value={data.targetRole}
          onChange={e => update('targetRole', e.target.value)}
        >
          <option value="">Target Role</option>
          <option value="Software Engineer">Software Engineer</option>
          <option value="Senior Software Engineer">Senior Software Engineer</option>
          <option value="Staff Engineer">Staff Engineer</option>
          <option value="ML Engineer">ML Engineer</option>
          <option value="Data Scientist">Data Scientist</option>
          <option value="Product Manager">Product Manager</option>
          <option value="Engineering Manager">Engineering Manager</option>
        </select>
        <select
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500"
          value={data.yearsExp}
          onChange={e => update('yearsExp', e.target.value)}
        >
          <option value="">Years of Experience</option>
          <option value="0-2">0-2 years</option>
          <option value="3-5">3-5 years</option>
          <option value="6-10">6-10 years</option>
          <option value="10+">10+ years</option>
        </select>
      </div>
    </div>
  )
}
