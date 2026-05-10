import type { FormData, AIOutput } from '../lib/types'

interface Props { formData: FormData; aiOutput: AIOutput }

export default function ResumePreview({ formData, aiOutput }: Props) {
  const { personal } = formData
  const allSkills = [
    ...(aiOutput.skills.languages ?? []),
    ...(aiOutput.skills.frameworks ?? []),
    ...(aiOutput.skills.cloud ?? []),
    ...(aiOutput.skills.databases ?? []),
    ...(aiOutput.skills.aiml ?? []),
  ]

  return (
    <div className="rounded-2xl overflow-hidden shadow-2xl shadow-violet-500/10">
      <div id="resume-preview" style={{ fontFamily: 'Georgia, serif', color: '#1a1a2e', background: 'white', padding: '48px 56px', minHeight: '400px' }}>

        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'24px', paddingBottom:'20px', borderBottom:'2px solid #7c6aff' }}>
          <div>
            <div style={{ fontSize:'30px', fontWeight:800, fontFamily:'Arial,sans-serif', letterSpacing:'-1px' }}>
              {personal.fname} {personal.lname}
            </div>
            <div style={{ fontSize:'15px', color:'#6060a0', marginTop:'4px' }}>{personal.title}</div>
          </div>
          <div style={{ textAlign:'right', fontSize:'12px', color:'#6060a0', lineHeight:'1.9', fontFamily:'Arial,sans-serif' }}>
            {personal.email && <div>{personal.email}</div>}
            {personal.phone && <div>{personal.phone}</div>}
            {personal.location && <div>{personal.location}</div>}
            {personal.linkedin && <div style={{ color:'#7c6aff' }}>{personal.linkedin}</div>}
            {personal.github && <div style={{ color:'#7c6aff' }}>{personal.github}</div>}
          </div>
        </div>

        {aiOutput.summary && (
          <Section title="Professional Summary">
            <p style={{ fontSize:'13px', color:'#4040a0', lineHeight:'1.75' }}>{aiOutput.summary}</p>
          </Section>
        )}

        {allSkills.length > 0 && (
          <Section title="Technical Skills">
            <div style={{ display:'flex', flexWrap:'wrap', gap:'6px' }}>
              {allSkills.map(s => (
                <span key={s} style={{ background:'#f0eeff', color:'#5b4fcf', padding:'3px 10px', borderRadius:'4px', fontSize:'12px', fontFamily:'Arial,sans-serif', fontWeight:500 }}>{s}</span>
              ))}
            </div>
          </Section>
        )}

        {aiOutput.experience?.length > 0 && (
          <Section title="Work Experience">
            {aiOutput.experience.map((e, i) => (
              <div key={i} style={{ marginBottom:'14px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'3px' }}>
                  <div>
                    <span style={{ fontSize:'15px', fontWeight:700, fontFamily:'Arial,sans-serif' }}>{e.title}</span>
                    <span style={{ fontSize:'14px', color:'#4040a0', fontFamily:'Arial,sans-serif' }}> · {e.company}</span>
                  </div>
                  <span style={{ fontSize:'12px', color:'#9090b0', fontFamily:'Arial,sans-serif' }}>{e.start} – {e.end}</span>
                </div>
                <ul style={{ paddingLeft:'18px', margin:0 }}>
                  {e.bullets.map((b, j) => (
                    <li key={j} style={{ fontSize:'13px', color:'#4040a0', lineHeight:'1.6', marginBottom:'2px' }}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        )}

        {aiOutput.projects?.length > 0 && (
          <Section title="Projects">
            {aiOutput.projects.map((p, i) => (
              <div key={i} style={{ marginBottom:'12px' }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <div>
                    <span style={{ fontSize:'14px', fontWeight:700, fontFamily:'Arial,sans-serif' }}>{p.name}</span>
                    {p.stats && <span style={{ fontSize:'12px', color:'#7c6aff', fontFamily:'Arial,sans-serif' }}> · {p.stats}</span>}
                  </div>
                  {p.url && <span style={{ fontSize:'12px', color:'#7c6aff', fontFamily:'Arial,sans-serif' }}>{p.url}</span>}
                </div>
                <div style={{ fontSize:'12px', color:'#6060a0', fontFamily:'Arial,sans-serif', marginBottom:'2px' }}>{p.tech}</div>
                <div style={{ fontSize:'13px', color:'#4040a0', lineHeight:'1.6' }}>{p.desc}</div>
              </div>
            ))}
          </Section>
        )}

        {aiOutput.education?.length > 0 && (
          <Section title="Education">
            {aiOutput.education.map((e, i) => (
              <div key={i} style={{ marginBottom:'10px' }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <div>
                    <span style={{ fontSize:'14px', fontWeight:700, fontFamily:'Arial,sans-serif' }}>{e.degree}</span>
                    <span style={{ fontSize:'14px', color:'#4040a0', fontFamily:'Arial,sans-serif' }}> · {e.institution}</span>
                  </div>
                  <span style={{ fontSize:'12px', color:'#9090b0', fontFamily:'Arial,sans-serif' }}>{e.year}{e.gpa ? ` · GPA: ${e.gpa}` : ''}</span>
                </div>
                {e.extra && <div style={{ fontSize:'12px', color:'#888', fontFamily:'Arial,sans-serif', marginTop:'2px' }}>{e.extra}</div>}
              </div>
            ))}
          </Section>
        )}
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom:'20px' }}>
      <div style={{ fontSize:'11px', fontWeight:700, textTransform:'uppercase', letterSpacing:'2px', color:'#7c6aff', marginBottom:'10px', fontFamily:'Arial,sans-serif', borderBottom:'1px solid #eeeeee', paddingBottom:'4px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}
