import {
  Document, Packer, Paragraph, TextRun,
  AlignmentType, BorderStyle
} from 'docx'
import { saveAs } from 'file-saver'
import type { FormData, AIOutput } from './types'

export async function downloadWord(formData: FormData, aiOutput: AIOutput, filename = 'resume.docx') {
  const { personal } = formData

  const allSkills = [
    ...(aiOutput.skills.languages ?? []),
    ...(aiOutput.skills.frameworks ?? []),
    ...(aiOutput.skills.cloud ?? []),
    ...(aiOutput.skills.databases ?? []),
    ...(aiOutput.skills.aiml ?? []),
  ]

  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({
          children: [new TextRun({ text: `${personal.fname} ${personal.lname}`, bold: true, size: 48, color: '1a1a2e' })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [new TextRun({ text: personal.title, size: 24, color: '6060a0' })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [new TextRun({
            text: [personal.email, personal.phone, personal.location, personal.linkedin, personal.github]
              .filter(Boolean).join('  |  '),
            size: 18, color: '888888'
          })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
        }),

        ...(aiOutput.summary ? [
          sectionHeading('PROFESSIONAL SUMMARY'),
          new Paragraph({ children: [new TextRun({ text: aiOutput.summary, size: 20 })], spacing: { after: 200 } }),
        ] : []),

        ...(allSkills.length ? [
          sectionHeading('TECHNICAL SKILLS'),
          new Paragraph({ children: [new TextRun({ text: allSkills.join(' · '), size: 20 })], spacing: { after: 200 } }),
        ] : []),

        ...(aiOutput.experience?.length ? [
          sectionHeading('WORK EXPERIENCE'),
          ...aiOutput.experience.flatMap(exp => [
            new Paragraph({
              children: [
                new TextRun({ text: exp.title, bold: true, size: 22 }),
                new TextRun({ text: `  ·  ${exp.company}`, size: 22, color: '4040a0' }),
                new TextRun({ text: `  ${exp.start} – ${exp.end}`, size: 18, color: '888888' }),
              ],
            }),
            ...exp.bullets.map(b =>
              new Paragraph({ children: [new TextRun({ text: `• ${b}`, size: 19 })], indent: { left: 240 } })
            ),
            new Paragraph({ text: '', spacing: { after: 120 } }),
          ]),
        ] : []),

        ...(aiOutput.projects?.length ? [
          sectionHeading('PROJECTS'),
          ...aiOutput.projects.flatMap(p => [
            new Paragraph({
              children: [
                new TextRun({ text: p.name, bold: true, size: 22 }),
                new TextRun({ text: `  [${p.tech}]`, size: 18, color: '6060a0' }),
                ...(p.stats ? [new TextRun({ text: `  ${p.stats}`, size: 18, color: '888888' })] : []),
              ],
            }),
            new Paragraph({ children: [new TextRun({ text: p.desc, size: 19 })], indent: { left: 240 } }),
            new Paragraph({ text: '', spacing: { after: 120 } }),
          ]),
        ] : []),

        ...(aiOutput.education?.length ? [
          sectionHeading('EDUCATION'),
          ...aiOutput.education.flatMap(e => [
            new Paragraph({
              children: [
                new TextRun({ text: e.degree, bold: true, size: 22 }),
                new TextRun({ text: `  ·  ${e.institution}`, size: 22, color: '4040a0' }),
                new TextRun({ text: `  ${e.year}${e.gpa ? '  ·  GPA: ' + e.gpa : ''}`, size: 18, color: '888888' }),
              ],
            }),
            ...(e.extra ? [new Paragraph({ children: [new TextRun({ text: e.extra, size: 18, color: '666666' })], indent: { left: 240 } })] : []),
            new Paragraph({ text: '', spacing: { after: 80 } }),
          ]),
        ] : []),
      ],
    }],
  })

  const blob = await Packer.toBlob(doc)
  saveAs(blob, filename)
}

function sectionHeading(text: string) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 22, color: '7c6aff', allCaps: true })],
    spacing: { before: 240, after: 120 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: '7c6aff', space: 4 } },
  })
}
