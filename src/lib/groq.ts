import Groq from 'groq-sdk'
import type { FormData, AIOutput } from './types'

// Fix for SSL certificate issues in development
if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'production') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
}

export async function generateResume(formData: FormData): Promise<AIOutput> {
  console.log('=== generateResume called ===')
  
  const apiKey = import.meta.env.VITE_GROQ_API_KEY
  console.log('API Key from env:', apiKey ? `${apiKey.substring(0, 10)}...` : 'NOT FOUND')
  
  if (!apiKey) {
    const error = 'API key not configured. Please add VITE_GROQ_API_KEY to your .env file'
    console.error(error)
    throw new Error(error)
  }

  try {
    console.log('Creating Groq client...')
    const client = new Groq({ 
      apiKey,
      dangerouslyAllowBrowser: true
    })
    console.log('Groq client created successfully')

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

    console.log('Calling Groq API...')
    console.log('Model: llama-3.3-70b-versatile')
    
    const response = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 2000,
    })

    console.log('Groq API response received:', response)
    console.log('Response status:', response.choices?.[0]?.finish_reason)

    const text = response.choices[0]?.message?.content
      ?.replace(/```json|```/g, '')
      .trim() || '{}'

    console.log('Extracted text:', text.substring(0, 200) + '...')
    console.log('Parsing JSON...')
    
    const parsed = JSON.parse(text) as AIOutput
    console.log('JSON parsed successfully')
    
    return parsed
  } catch (error: any) {
    console.error('=== ERROR in generateResume ===')
    console.error('Error type:', error?.constructor?.name)
    console.error('Error message:', error?.message)
    console.error('Error stack:', error?.stack)
    console.error('Full error object:', error)
    
    if (error?.message?.includes('fetch')) {
      throw new Error('Network error: Unable to connect to Groq API. Check your internet connection.')
    }
    
    if (error?.status === 401) {
      throw new Error('Invalid API key. Please check your VITE_GROQ_API_KEY in .env file')
    }
    
    if (error?.status === 429) {
      throw new Error('Rate limit exceeded. Please try again in a few moments.')
    }
    
    throw new Error(error?.message || 'Failed to generate resume. Please check console for details.')
  }
}
