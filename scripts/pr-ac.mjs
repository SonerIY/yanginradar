#!/usr/bin/env node
// gh CLI olmadan GitHub PR işlemleri (yerel içerik görevi için).
// Token, git'in kayıtlı kimlik bilgisinden alınır ve hiçbir yere yazdırılmaz.
//   node scripts/pr-ac.mjs list
//   node scripts/pr-ac.mjs create <dal> <başlık> <açıklama-dosyası>
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const REPO = 'SonerIY/yanginradar'
const cred = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n' }).toString()
const token = cred.match(/^password=(.*)$/m)?.[1]
if (!token) {
  console.error('GitHub kimlik bilgisi bulunamadı (git credential fill).')
  process.exit(1)
}
const gh = async (path, init = {}) => {
  const r = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'yanginradar-icerik',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
  })
  const data = await r.json().catch(() => ({}))
  if (!r.ok) {
    console.error(`GitHub API ${r.status}: ${data.message ?? ''}`, JSON.stringify(data.errors ?? ''))
    process.exit(1)
  }
  return data
}

const [cmd, ...args] = process.argv.slice(2)
if (cmd === 'list') {
  const prs = await gh('/pulls?state=open&per_page=100')
  for (const p of prs) console.log(`#${p.number}\t${p.head.ref}\t${p.title}`)
  console.log(`Açık PR: ${prs.length}`)
} else if (cmd === 'create') {
  const [head, title, bodyFile] = args
  if (!head || !title || !bodyFile) {
    console.error('Kullanım: create <dal> <başlık> <açıklama-dosyası>')
    process.exit(1)
  }
  const pr = await gh('/pulls', {
    method: 'POST',
    body: JSON.stringify({ title, head, base: 'main', body: readFileSync(bodyFile, 'utf8') }),
  })
  console.log(pr.html_url)
} else {
  console.error('Komut: list | create')
  process.exit(1)
}
