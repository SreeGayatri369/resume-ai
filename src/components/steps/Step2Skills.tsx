import SkillTagInput from '../SkillTagInput'
import type { Skills } from '../../lib/types'

interface Props {
  data: Skills
  onChange: (data: Skills) => void
}

export default function Step2Skills({ data, onChange }: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-6 text-white/90">Technical Skills</h2>
      <SkillTagInput
        label="Programming Languages"
        hint="e.g. Python, JavaScript, TypeScript, Java, Go (press Enter or comma to add)"
        tags={data.langs}
        onChange={langs => onChange({ ...data, langs })}
      />
      <SkillTagInput
        label="Frameworks & Libraries"
        hint="e.g. React, Node.js, Django, TensorFlow, PyTorch"
        tags={data.frameworks}
        onChange={frameworks => onChange({ ...data, frameworks })}
      />
      <SkillTagInput
        label="Cloud & DevOps"
        hint="e.g. AWS, GCP, Azure, Docker, Kubernetes, Terraform"
        tags={data.cloud}
        onChange={cloud => onChange({ ...data, cloud })}
      />
      <SkillTagInput
        label="Databases & Tools"
        hint="e.g. PostgreSQL, MongoDB, Redis, Git, CI/CD"
        tags={data.tools}
        onChange={tools => onChange({ ...data, tools })}
      />
      <SkillTagInput
        label="AI/ML Specializations"
        hint="e.g. NLP, Computer Vision, LLMs, Reinforcement Learning"
        tags={data.aiml}
        onChange={aiml => onChange({ ...data, aiml })}
      />
    </div>
  )
}
