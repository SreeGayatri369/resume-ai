import type { FormData } from '../lib/types'

export default function StrengthMeter({ form }: { form: FormData }) {
  let score = 0
  const { personal, skills, experience, education, projects } = form
  if (personal.fname && personal.lname) score += 15
  if (personal.email) score += 10
  if (personal.title) score += 10
  if (personal.targetRole) score += 5
  const totalSkills = Object.values(skills).flat().length
  score += Math.min(totalSkills * 2, 20)
  score += Math.min(experience.length * 10, 20)
  score += Math.min(education.length * 5, 10)
  score += Math.min(projects.length * 5, 10)
  score = Math.min(score, 100)

  const color = score >= 80 ? '#34d399' : score >= 50 ? '#fbbf24' : '#7c6aff'
  const label = score >= 80 ? '🌟 Ready for FAANG applications!' : score >= 50 ? '💪 Good — keep filling in details' : '📝 Keep going...'

  return (
    <div className="mt-6 p-4 bg-white/3 border border-white/8 rounded-xl">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-white/40">{label}</span>
        <span className="text-xs font-bold" style={{ color }}>{score}%</span>
      </div>
      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${score}%`, background: color }} />
      </div>
    </div>
  )
}
