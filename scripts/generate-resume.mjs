import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

// Generates a simple, dependency-free one-page PDF from verified portfolio content.
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../public/Ashish_Prajapati_Full_Stack_Developer_Resume.pdf')

const escape = (value) => value.replace(/[\\()]/g, '\\$&').replace(/[^\x20-\x7E]/g, '-')

const lines = []
let y = 792

function text(value, { size = 10, bold = false, x = 56, gap = 0, color = '0.12 0.13 0.16' } = {}) {
  y -= size + gap
  const font = bold ? 'F2' : 'F1'
  lines.push(
    `BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${escape(value)}) Tj ET`,
  )
}

function rule(gap = 8) {
  y -= gap
  lines.push(`0.85 0.85 0.85 RG 0.6 w ${56} ${y} m 556 ${y} l S`)
  y -= 6
}

function heading(value) {
  y -= 8
  text(value.toUpperCase(), { size: 9, bold: true, color: '0.17 0.33 0.78', gap: 2 })
}

text('ASHISH PRAJAPATI', { size: 24, bold: true, gap: 2 })
text('Full-Stack Developer | AI/ML Enthusiast | Software Developer', { size: 10.5, gap: 2 })
text('India  |  ap5381545@gmail.com  |  github.com/Anticoder03  |  ashish-prajapati.me', {
  size: 9,
  color: '0.35 0.36 0.40',
})
rule(10)

heading('Profile')
text(
  'Software developer and BCA student building practical, scalable digital solutions across full-stack',
  { size: 9.5, gap: 1 },
)
text(
  'development, AI/ML, data science, and cloud computing. Learning by building and exploring new technology.',
  { size: 9.5 },
)

heading('Experience')
text('Artificial Intelligence and Machine Learning Intern | Elevate Labs', { size: 10, bold: true, gap: 2 })
text('22 Sep 2025 - 08 Nov 2025', { size: 9, color: '0.35 0.36 0.40', gap: 2 })
text('Practical exposure to machine learning concepts, model development, and applied AI workflows.', {
  size: 9.5,
  gap: 6,
})
text('Laravel Developer Intern | Enjay IT Solutions Pvt. Ltd. (Remote)', { size: 10, bold: true, gap: 2 })
text(
  'Contributed to Astra CRM using Laravel, PHP, MySQL, and frontend technologies: CRM application',
  { size: 9.5, gap: 1 },
)
text('development, backend functionality, database integration, UI implementation, and existing architecture.', {
  size: 9.5,
  gap: 6,
})
text('HTML/CSS Developer Internship Program | Nixona Solutions (additional program, completion unverified)', {
  size: 9,
  gap: 2,
})

heading('Selected Projects')
text('Astra CRM - PHP, Laravel, MySQL, Tailwind CSS, Bootstrap, jQuery, Chart.js', { size: 9.5, bold: true, gap: 2 })
text('CRM for customers, leads, opportunities, tasks, sales, inventory, permissions, and reporting.', {
  size: 9.5,
  gap: 5,
})
text('Churn Prediction - Python, Scikit-learn, Flask, Joblib, Gunicorn, AWS EC2', { size: 9.5, bold: true, gap: 2 })
text('Trained model served through a Flask API and deployed on AWS EC2.', { size: 9.5, gap: 5 })
text('Student Performance Analysis - Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn', {
  size: 9.5,
  bold: true,
  gap: 2,
})
text('Linear regression study: MSE 4.3059, RMSE 2.075, R2 0.98843.', { size: 9.5, gap: 5 })
text('Other work: Haimiya Senpai, RK Desai College website, Inventory Management System, AnimeForge,', {
  size: 9.5,
  gap: 1,
})
text('Astra Billing System, Visitor Management System, Hospital Management System, Text Utilities.', {
  size: 9.5,
})

heading('Technical Skills')
text('Frontend: HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS, Bootstrap, jQuery, GSAP', {
  size: 9,
  gap: 1,
})
text('Backend: PHP, Laravel, Node.js, Express.js, Python, Django, Flask, Java, Spring Boot, Spring MVC', {
  size: 9,
  gap: 1,
})
text('Databases: MySQL, PostgreSQL, SQLite, Supabase', { size: 9, gap: 1 })
text(
  'AI/ML: NumPy, Pandas, Scikit-learn, XGBoost, MLflow, Matplotlib, Seaborn, LLMs, GGUF, llama.cpp, LM Studio, Hugging Face',
  { size: 9, gap: 1 },
)
text('Cloud & DevOps: AWS, Azure, GCP, Docker, Docker Compose, GitHub Actions, CI/CD, Linux', {
  size: 9,
  gap: 1,
})
text('Analytics: SQL, Excel, Power BI, EDA, Data Visualization; Tools: Git, GitHub, VS Code, Netlify, Vercel', {
  size: 9,
})

heading('Certifications & Education')
text('AWS: Getting Started with DevOps on AWS (22 Nov 2025); AWS CLI Basics', { size: 9.5, gap: 2 })
text('Elevate Labs: Artificial Intelligence and Machine Learning Internship', { size: 9.5, gap: 2 })
text('Bachelor of Computer Applications (BCA) - institution name to be added', { size: 9.5 })

const stream = lines.join('\n')
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}\nendstream`,
]

let pdf = '%PDF-1.4\n'
const offsets = [0]
objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, 'latin1'))
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`
})

const xrefOffset = Buffer.byteLength(pdf, 'latin1')
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
offsets.slice(1).forEach((offset) => {
  pdf += `${String(offset).padStart(10, '0')} 00000 n \n`
})
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`

writeFileSync(out, Buffer.from(pdf, 'latin1'))
console.log(`Wrote ${out}`)
