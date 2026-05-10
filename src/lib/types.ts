export interface PersonalInfo {
  fname: string
  lname: string
  title: string
  email: string
  phone: string
  linkedin: string
  github: string
  location: string
  targetRole: string
  yearsExp: string
}

export interface Skills {
  langs: string[]
  frameworks: string[]
  cloud: string[]
  tools: string[]
  aiml: string[]
}

export interface Experience {
  id: string
  title: string
  company: string
  start: string
  end: string
  desc: string
}

export interface Education {
  id: string
  degree: string
  institution: string
  year: string
  gpa: string
  extra: string
}

export interface Project {
  id: string
  name: string
  tech: string
  url: string
  stats: string
  desc: string
}

export interface FormData {
  personal: PersonalInfo
  skills: Skills
  experience: Experience[]
  education: Education[]
  projects: Project[]
  meta: {
    targetCompany: string
    jobDesc: string
    aiNotes: string
  }
}

export interface AIOutput {
  summary: string
  experience: Array<{
    title: string
    company: string
    start: string
    end: string
    bullets: string[]
  }>
  education: Array<{
    degree: string
    institution: string
    year: string
    gpa: string
    extra: string
  }>
  projects: Array<{
    name: string
    tech: string
    url: string
    stats: string
    desc: string
  }>
  skills: {
    languages: string[]
    frameworks: string[]
    cloud: string[]
    databases: string[]
    aiml: string[]
  }
  ats_score: number
  ats_keywords: string[]
  tips: string[]
}
