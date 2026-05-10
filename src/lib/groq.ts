import type { FormData, AIOutput } from './types'

export async function generateResume(formData: FormData): Promise<AIOutput> {
  console.log('=== generateResume called ===')

  try {
    const { personal, skills, experience, education, projects, meta } = formData
    console.log('Building prompt...')

    const prompt = `You are an elite technical resume writer for top tech companies like Google, Meta, Microsoft, Amazon, and AI labs.

CANDIDATE:
Name: ${personal.fname} ${personal.lname}
Title: ${personal.title}
Email: ${personal.email} | Phone: ${personal.phone}
LinkedIn: ${personal.linkedin} | GitHub: ${personal.github}
Location: ${personal.location}
Target Role: ${personal.targetRole}
Experience Level: ${personal.yearsExp}

SKILLS:
Languages: ${skills.langs.join(', ')}
Frameworks: ${skills.frameworks.join(', ')}
Cloud/DevOps: ${skills.cloud.join(', ')}
Tools/DBs: ${skills.tools.join(', ')}
AI/ML: ${skills.aiml.join(', ')}

WORK EXPERIENCE:
${experience.map((e, i) => `${i + 1}. ${e.title} @ ${e.company} (${e.start}–${e.end})\n${e.desc}`).join('\n\n')}

EDUCATION:
${education.map(e => `${e.degree} — ${e.institution} (${e.year}) GPA: ${e.gpa} | ${e.extra}`).join('\n')}

PROJECTS:
${projects.map(p => `${p.name} [${p.tech}] ${p.stats}\n${p.desc}`).join('\n\n')}

TARGET COMPANY: ${meta.targetCompany || 'Top tech / AI companies'}
JOB DESCRIPTION: ${meta.jobDesc || 'Not provided'}
SPECIAL NOTES: ${meta.aiNotes || 'None'}

INSTRUCTIONS:
- Write a powerful 3-4 sentence professional summary
- Rewrite ALL experience bullets using STAR format with quantified impact
- Naturally include ATS keywords from the job description if provided
- For AI labs: emphasize safety, research rigor, ML expertise
- For Google/Meta: emphasize scale, distributed systems, product impact
- Return ONLY valid JSON, no markdown backticks, no explanation

{
  "summary": "...",
  "experience": [{"title":"","company":"","start":"","end":"","bullets":["...","...","..."]}],
  "education": [{"degree":"","institution":"","year":"","gpa":"","extra":""}],
  "projects": [{"name":"","tech":"","url":"","stats":"","desc":""}],
  "skills": {"languages":[],"frameworks":[],"cloud":[],"databases":[],"aiml":[]},
  "ats_score": 85,
  "ats_keywords": ["keyword1","keyword2","keyword3"],
  "tips": ["tip1","tip2"]
}`

    console.log('Calling API proxy...')
    
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error || 'API request failed')
    }

    const data = await response.json()
    console.log('API response received')

    const text = data.result
      .replace(/```json|```/g, '')
      .trim()

    console.log('Extracted text:', text.substring(0, 200) + '...')
    console.log('Parsing JSON...')
    
    const parsed = JSON.parse(text) as AIOutput
    console.log('JSON parsed successfully')
    
    return parsed
  } catch (error: any) {
    console.error('=== ERROR in generateResume ===')
    console.error('Error type:', error?.constructor?.name)
    console.error('Error message:', error?.message)
    console.error('Full error object:', error)
    
    throw new Error(error?.message || 'Failed to generate resume. Please check console for details.')
  }
}
