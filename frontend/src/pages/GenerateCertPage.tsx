// // import { useEffect, useMemo, useState } from 'react'
// // import { createCsr, issueCert, listKeys, type KeyDto } from '../lib/api'

// // type SubjectForm = {
// //   CN: string; O: string; OU: string; L: string; ST: string; C: string;
// // }

// // function buildSubjectDn(s: SubjectForm) {
// //   const parts: string[] = []
// //   if (s.CN) parts.push(`CN=${s.CN}`)
// //   if (s.OU) parts.push(`OU=${s.OU}`)
// //   if (s.O)  parts.push(`O=${s.O}`)
// //   if (s.L)  parts.push(`L=${s.L}`)
// //   if (s.ST) parts.push(`ST=${s.ST}`)
// //   if (s.C)  parts.push(`C=${s.C}`)
// //   return parts.join(',')
// // }

// // export default function IssueCertPage() {
// //   const [keys, setKeys] = useState<KeyDto[]>([])
// //   const [keyId, setKeyId] = useState<number | ''>('')
// //   const [issuerCertId, setIssuerCertId] = useState<number | ''>('') // INTERMEDIATE CERT ID (not key id)
// //   const [days, setDays] = useState(365)
// //   const [serverAuth, setServerAuth] = useState(true)
// //   const [clientAuth, setClientAuth] = useState(false)
// //   const [subj, setSubj] = useState<SubjectForm>({ CN:'', O:'DocSeal', OU:'Users', L:'Hyderabad', ST:'TS', C:'IN' })
// //   const subjectDn = useMemo(()=>buildSubjectDn(subj), [subj])

// //   const [busy, setBusy] = useState(false)
// //   const [error, setError] = useState<string | null>(null)

// //   const [csrId, setCsrId] = useState<number | null>(null)
// //   const [csrPem, setCsrPem] = useState<string | null>(null)
// //   const [leaf, setLeaf] = useState<null | { id: number; path: string; serial: string; subject: string; issuer: string }>(null)

// //   useEffect(() => {
// //     listKeys().then(setKeys).catch(e => setError(String(e)))
// //   }, [])

// //   async function onSubmit(e: React.FormEvent) {
// //     e.preventDefault()
// //     setError(null)
// //     setBusy(true)
// //     setLeaf(null)
// //     try {
// //       if (!keyId) throw new Error('Select a key to use for the CSR.')
// //       if (!issuerCertId) throw new Error('Enter the Intermediate CA certificate id (issuerCertId).')
// //       if (!subj.CN) throw new Error('Common Name (CN) is required.')

// //       // 1) Create CSR
// //       const csr = await createCsr({ keyId: Number(keyId), subjectDn })
// //       setCsrId(csr.id)
// //       setCsrPem(csr.pem ?? null)

// //       // 2) Issue cert from Intermediate CA
// //       const issued = await issueCert({
// //         issuerCertId: Number(issuerCertId),
// //         csrId: csr.id,
// //         days,
// //         serverAuth,
// //         clientAuth
// //       })
// //       setLeaf({ id: issued.id, path: issued.path, serial: issued.serial, subject: issued.subject, issuer: issued.issuer })
// //     } catch (err: any) {
// //       setError(err?.message ?? String(err))
// //     } finally {
// //       setBusy(false)
// //     }
// //   }

// //   function downloadText(filename: string, text: string) {
// //     const blob = new Blob([text], { type: 'application/x-pem-file' })
// //     const url = URL.createObjectURL(blob)
// //     const a = document.createElement('a')
// //     a.href = url
// //     a.download = filename
// //     a.click()
// //     URL.revokeObjectURL(url)
// //   }

// //   return (
// //     <div className="mx-auto max-w-5xl px-4 py-10">
// //       <h1 className="text-2xl font-bold">Issue Certificate (CSR ➜ Intermediate CA)</h1>
// //       <p className="mt-1 text-sm text-slate-600">
// //         Fill the subject, select a key to generate the CSR, then issue a certificate from your Intermediate CA.
// //       </p>

// //       <form onSubmit={onSubmit} className="mt-6 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
// //         <div className="grid gap-4 md:grid-cols-2">
// //           <label className="flex flex-col gap-1">
// //             <span className="text-sm font-medium">Key (for CSR)</span>
// //             <select
// //               className="rounded-lg border border-slate-300 px-3 py-2"
// //               value={keyId}
// //               onChange={e => setKeyId(e.target.value ? Number(e.target.value) : '')}
// //             >
// //               <option value="">Select key…</option>
// //               {keys.map(k => (
// //                 <option key={k.id} value={k.id}>
// //                   #{k.id} · {k.algorithm} {k.keySize} · {k.publicKeyFingerprint.slice(0,8)}…
// //                 </option>
// //               ))}
// //             </select>
// //           </label>

// //           <label className="flex flex-col gap-1">
// //             <span className="text-sm font-medium">Issuer Certificate ID (Intermediate CA)</span>
// //             <input
// //               type="number"
// //               className="rounded-lg border border-slate-300 px-3 py-2"
// //               placeholder="e.g., 2"
// //               value={issuerCertId}
// //               onChange={e => setIssuerCertId(e.target.value ? Number(e.target.value) : '')}
// //             />
// //             <span className="text-xs text-slate-500">This is the <em>certificate id</em> of your Intermediate CA (not key id).</span>
// //           </label>
// //         </div>

// //         {/* Subject fields */}
// //         <div className="grid gap-4 md:grid-cols-3">
// //           <TextField label="Common Name (CN)" value={subj.CN} onChange={v=>setSubj(s=>({...s,CN:v}))} required />
// //           <TextField label="Organization (O)" value={subj.O} onChange={v=>setSubj(s=>({...s,O:v}))} />
// //           <TextField label="Org Unit (OU)" value={subj.OU} onChange={v=>setSubj(s=>({...s,OU:v}))} />
// //           <TextField label="Locality (L)" value={subj.L} onChange={v=>setSubj(s=>({...s,L:v}))} />
// //           <TextField label="State (ST)" value={subj.ST} onChange={v=>setSubj(s=>({...s,ST:v}))} />
// //           <TextField label="Country (C)" value={subj.C} onChange={v=>setSubj(s=>({...s,C:v}))} maxLength={2} />
// //         </div>

// //         <div className="rounded-xl border border-slate-200 p-4">
// //           <div className="text-sm font-medium">Extended Key Usage</div>
// //           <div className="mt-2 flex flex-wrap gap-4 text-sm">
// //             <label className="inline-flex items-center gap-2">
// //               <input type="checkbox" checked={serverAuth} onChange={e=>setServerAuth(e.target.checked)} />
// //               Server Authentication
// //             </label>
// //             <label className="inline-flex items-center gap-2">
// //               <input type="checkbox" checked={clientAuth} onChange={e=>setClientAuth(e.target.checked)} />
// //               Client Authentication
// //             </label>
// //           </div>
// //           <div className="mt-3 flex items-center gap-3">
// //             <label className="text-sm">Validity (days)</label>
// //             <input type="number" min={1} className="w-28 rounded-lg border border-slate-300 px-3 py-2"
// //                    value={days} onChange={e=>setDays(Number(e.target.value||'0'))} />
// //           </div>
// //         </div>

// //         <div className="rounded-xl bg-slate-50 p-3 text-sm">
// //           <div>Subject DN preview:</div>
// //           <div className="mt-1 font-mono">{subjectDn || '—'}</div>
// //         </div>

// //         {error && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700 text-sm">{error}</div>}

// //         <div className="flex gap-3">
// //           <button disabled={busy} className="btn btn-primary">{busy ? 'Working…' : 'Generate CSR & Issue'}</button>
// //           <button type="reset" className="btn btn-outline" onClick={() => { setCsrId(null); setCsrPem(null); setLeaf(null); setError(null); }}>
// //             Reset
// //           </button>
// //         </div>
// //       </form>

// //       {/* Results */}
// //       {csrId && (
// //         <div className="mt-8 grid gap-6 md:grid-cols-2">
// //           <div className="card">
// //             <div className="text-sm font-semibold">CSR (PEM)</div>
// //             <textarea className="mt-2 h-64 w-full resize-none rounded-lg border border-slate-300 p-2 font-mono text-xs"
// //                       readOnly value={csrPem ?? '(no PEM returned)'} />
// //             {csrPem && (
// //               <div className="mt-3">
// //                 <button className="btn btn-outline" onClick={()=>downloadText(`csr-${csrId}.pem`, csrPem)}>Download CSR</button>
// //               </div>
// //             )}
// //           </div>

// //           {leaf && (
// //             <div className="card">
// //               <div className="text-sm font-semibold">Issued Certificate</div>
// //               <div className="mt-2 text-sm">
// //                 <div><span className="font-medium">Cert ID:</span> {leaf.id}</div>
// //                 <div className="break-all"><span className="font-medium">Serial:</span> {leaf.serial}</div>
// //                 <div className="break-all"><span className="font-medium">Subject:</span> {leaf.subject}</div>
// //                 <div className="break-all"><span className="font-medium">Issuer:</span> {leaf.issuer}</div>
// //                 <div className="break-all"><span className="font-medium">Server path (PEM):</span> {leaf.path}</div>
// //               </div>
// //               <p className="mt-3 text-xs text-slate-500">
// //                 Note: the file path is on the server; to download from the browser we can add a download endpoint later.
// //               </p>
// //             </div>
// //           )}
// //         </div>
// //       )}
// //     </div>
// //   )
// // }

// // function TextField(props: { label: string; value: string; onChange: (v: string)=>void; required?: boolean; maxLength?: number }) {
// //   return (
// //     <label className="flex flex-col gap-1">
// //       <span className="text-sm font-medium">{props.label}</span>
// //       <input className="rounded-lg border border-slate-300 px-3 py-2"
// //              value={props.value}
// //              onChange={e=>props.onChange(e.target.value)}
// //              required={props.required}
// //              maxLength={props.maxLength} />
// //     </label>
// //   )
// // }

// import { useEffect, useMemo, useState } from 'react'
// import { api, type IssueResp } from '../lib/api'
// import type { KeyPair } from '../lib/types'

// type SubjectForm = { CN: string; O: string; OU: string; L: string; ST: string; C: string }
// const buildDN = (s: SubjectForm) => ['CN','OU','O','L','ST','C']
//   .map(k => (s as any)[k] ? `${k}=${(s as any)[k]}` : '')
//   .filter(Boolean).join(',')

// export default function IssueCertPage() {
//   const [keys, setKeys] = useState<KeyPair[]>([])
//   const [keyId, setKeyId] = useState<number | ''>('')
//   const [days, setDays] = useState(365)
//   // const [serverAuth, setServerAuth] = useState(false) // off by default now
//   // const [clientAuth, setClientAuth] = useState(false) // off by default now
//   const [subj, setSubj] = useState<SubjectForm>({ CN:'', O:'DocSeal', OU:'Users', L:'Hyderabad', ST:'TS', C:'IN' })
//   const subjectDn = useMemo(() => buildDN(subj), [subj])

//   const [busy, setBusy] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [csrId, setCsrId] = useState<number | null>(null)
//   const [csrPem, setCsrPem] = useState<string | null>(null)
//   const [leaf, setLeaf] = useState<IssueResp | null>(null)

//   useEffect(() => {
//     api.getKeys().then(setKeys).catch(e => setError(String(e)))
//   }, [])

//   async function onSubmit(e: React.FormEvent) {
//     e.preventDefault()
//     setError(null); setBusy(true); setLeaf(null)
//     try {
//       if (!keyId) throw new Error('Select a key for the CSR.')
//       if (!subj.CN) throw new Error('Common Name (CN) is required.')

//       // 1) Create CSR (server returns PEM + csrId)
//       const csr = await api.createCsr({ keyId: Number(keyId), subjectDn })
//       setCsrId(csr.id); setCsrPem(csr.pem ?? null)

//       // 2) Issue via configured Intermediate CA (no issuer id needed)
//       const issued = await api.issueCert({
//         csrId: csr.id,
//         days
//       })
//       setLeaf(issued)
//     } catch (err: any) {
//       setError(err?.message ?? String(err))
//     } finally {
//       setBusy(false)
//     }
//   }

//   function downloadText(filename: string, text: string) {
//     const blob = new Blob([text], { type: 'application/x-pem-file' })
//     const url = URL.createObjectURL(blob)
//     const a = document.createElement('a'); a.href = url; a.download = filename; a.click()
//     URL.revokeObjectURL(url)
//   }

//   return (
//     <div className="mx-auto max-w-5xl px-4 py-10">
//       <h1 className="text-2xl font-bold">Issue Certificate</h1>
//       <p className="mt-1 text-sm text-slate-600">
//         Generate a CSR with your key, then issue a document-signing certificate from the configured Intermediate CA.
//       </p>

//       <form onSubmit={onSubmit} className="mt-6 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//         <div className="grid gap-4 md:grid-cols-2">
//           <label className="flex flex-col gap-1">
//             <span className="text-sm font-medium">Key (for CSR)</span>
//             <select className="rounded-lg border border-slate-300 px-3 py-2"
//                     value={keyId} onChange={e => setKeyId(e.target.value ? Number(e.target.value) : '')}>
//               <option value="">Select key…</option>
//               {keys.map(k => (
//                 <option key={k.id} value={k.id}>
//                   #{k.id} · {k.algorithm} {k.keySize} · {k.publicKeyFingerprint?.slice(0,8)}…
//                 </option>
//               ))}
//             </select>
//           </label>

//           <div className="rounded-xl border border-slate-200 p-3">
//             <div className="text-sm font-medium">Validity (days)</div>
//             <input type="number" min={1} className="mt-2 w-28 rounded-lg border border-slate-300 px-3 py-2"
//                    value={days} onChange={e=>setDays(Number(e.target.value||'0'))} />
//           </div>
//         </div>

//         {/* Subject */}
//         <div className="grid gap-4 md:grid-cols-3">
//           <TextField label="Common Name (CN)" value={subj.CN} onChange={v=>setSubj(s=>({...s,CN:v}))} required />
//           <TextField label="Organization (O)" value={subj.O}  onChange={v=>setSubj(s=>({...s,O:v}))} />
//           <TextField label="Org Unit (OU)"  value={subj.OU} onChange={v=>setSubj(s=>({...s,OU:v}))} />
//           <TextField label="Locality (L)"   value={subj.L}  onChange={v=>setSubj(s=>({...s,L:v}))} />
//           <TextField label="State (ST)"     value={subj.ST} onChange={v=>setSubj(s=>({...s,ST:v}))} />
//           <TextField label="Country (C)"    value={subj.C}  onChange={v=>setSubj(s=>({...s,C:v}))} maxLength={2} />
//         </div>



//         <div className="rounded-xl bg-slate-50 p-3 text-sm">
//           <div>Subject DN preview:</div>
//           <div className="mt-1 font-mono">{subjectDn || '—'}</div>
//         </div>

//         {error && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700 text-sm">{error}</div>}

//         <div className="flex gap-3">
//           <button disabled={busy} className="btn btn-primary">{busy ? 'Working…' : 'Generate CSR & Issue'}</button>
//           <button type="reset" className="btn btn-outline" onClick={() => { setCsrId(null); setCsrPem(null); setLeaf(null); setError(null); }}>
//             Reset
//           </button>
//         </div>
//       </form>

//       {/* Results */}
//       {csrId && (
//         <div className="mt-8 grid gap-6 md:grid-cols-2">
//           <div className="card">
//             <div className="text-sm font-semibold">CSR (PEM)</div>
//             <textarea className="mt-2 h-64 w-full resize-none rounded-lg border border-slate-300 p-2 font-mono text-xs"
//                       readOnly value={csrPem ?? '(no PEM returned)'} />
//             {csrPem && <div className="mt-3">
//               <button className="btn btn-outline" onClick={()=>downloadText(`csr-${csrId}.pem`, csrPem!)}>Download CSR</button>
//             </div>}
//           </div>

//           {leaf && (
//             <div className="card">
//               <div className="text-sm font-semibold">Issued Certificate</div>
//               <div className="mt-2 text-sm">
//                 <div><span className="font-medium">Cert ID:</span> {leaf.id}</div>
//                 <div className="break-all"><span className="font-medium">Serial:</span> {leaf.serial}</div>
//                 <div className="break-all"><span className="font-medium">Subject:</span> {leaf.subject}</div>
//                 <div className="break-all"><span className="font-medium">Issuer:</span> {leaf.issuer}</div>
//                 <div className="break-all"><span className="font-medium">Server path (PEM):</span> {leaf.path}</div>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   )
// }

// function TextField(props: { label: string; value: string; onChange: (v: string)=>void; required?: boolean; maxLength?: number }) {
//   return (
//     <label className="flex flex-col gap-1">
//       <span className="text-sm font-medium">{props.label}</span>
//       <input className="rounded-lg border border-slate-300 px-3 py-2"
//              value={props.value}
//              onChange={e=>props.onChange(e.target.value)}
//              required={props.required}
//              maxLength={props.maxLength} />
//     </label>
//   )
// }


// import { useEffect, useMemo, useState } from 'react'
// import { api, type IssueResp } from '../lib/api'
// import type { KeyPair } from '../lib/types'

// type SubjectForm = { CN: string; O: string; OU: string; L: string; ST: string; C: string }
// const buildDN = (s: SubjectForm) => ['CN', 'OU', 'O', 'L', 'ST', 'C']
//   .map(k => (s as any)[k] ? `${k}=${(s as any)[k]}` : '')
//   .filter(Boolean).join(',')

// export default function GenerateCertPage() {
//   const [keys, setKeys] = useState<KeyPair[]>([])
//   const [keyId, setKeyId] = useState<number | ''>('')
//   const [days, setDays] = useState(365)
//   const [subj, setSubj] = useState<SubjectForm>({ CN: '', O: 'DocSeal', OU: 'Users', L: 'Hyderabad', ST: 'TS', C: 'IN' })
//   const subjectDn = useMemo(() => buildDN(subj), [subj])

//   const [busy, setBusy] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [csrId, setCsrId] = useState<number | null>(null)
//   const [csrPem, setCsrPem] = useState<string | null>(null)
//   const [leaf, setLeaf] = useState<IssueResp | null>(null)

//   useEffect(() => { api.getKeys().then(setKeys).catch(e => setError(String(e))) }, [])

//   async function onSubmit(e: React.FormEvent) {
//     e.preventDefault()
//     setError(null); setBusy(true); setLeaf(null)
//     try {
//       if (!keyId) throw new Error('Select a key for the CSR.')
//       if (!subj.CN) throw new Error('Common Name (CN) is required.')

//       const csr = await api.createCsr({ keyId: Number(keyId), subjectDn })
//       setCsrId(csr.id); setCsrPem(csr.pem ?? null)

//       const issued = await api.issueCert({ csrId: csr.id, days })
//       setLeaf(issued)
//     } catch (err: any) {
//       setError(err?.message ?? String(err))
//     } finally {
//       setBusy(false)
//     }
//   }

//   function downloadText(filename: string, text: string) {
//     const blob = new Blob([text], { type: 'application/x-pem-file' })
//     const url = URL.createObjectURL(blob)
//     const a = document.createElement('a'); a.href = url; a.download = filename; a.click()
//     URL.revokeObjectURL(url)
//   }

//   // NEW: Fetch PEM from backend download endpoints
//   async function downloadCertPem() {
//     if (!leaf) return
//     try {
//       const pem = await api.getCertPem(leaf.id)
//       downloadText(`cert-${leaf.serial}.pem`, pem)
//     } catch (e: any) {
//       setError(e?.message ?? 'Download failed')
//     }
//   }
//   async function downloadChainPem() {
//     if (!leaf) return
//     try {
//       const pem = await api.getCertChain(leaf.id)
//       downloadText(`cert-${leaf.id}.pem`, pem)
//     } catch (e: any) {
//       setError(e?.message ?? 'Download failed')
//     }

//   }

//   return (
//     <div className="mx-auto max-w-5xl px-4 py-10">
//       <h1 className="text-2xl font-bold">Generate Certificate</h1>
//       <p className="mt-1 text-sm text-slate-600">
//         Create a CSR from your selected key, then generate a <b>document-signing</b> certificate from the configured Intermediate CA.
//       </p>

//       <form onSubmit={onSubmit} className="mt-6 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//         <div className="grid gap-4 md:grid-cols-2">
//           <label className="flex flex-col gap-1">
//             <span className="text-sm font-medium">Key (for CSR)</span>
//             <select className="rounded-lg border border-slate-300 px-3 py-2"
//               value={keyId} onChange={e => setKeyId(e.target.value ? Number(e.target.value) : '')}>
//               <option value="">Select key…</option>
//               {keys.map(k => (
//                 <option key={k.id} value={k.id}>
//                   #{k.id} · {k.algorithm} {k.keySize} · {k.publicKeyFingerprint?.slice(0, 8)}…
//                 </option>
//               ))}
//             </select>
//           </label>

//           <div className="rounded-xl border border-slate-200 p-3">
//             <div className="text-sm font-medium">Validity (days)</div>
//             <input type="number" min={1} className="mt-2 w-28 rounded-lg border border-slate-300 px-3 py-2"
//               value={days} onChange={e => setDays(Number(e.target.value || '0'))} />
//           </div>
//         </div>

//         {/* Subject */}
//         <div className="grid gap-4 md:grid-cols-3">
//           <TextField label="Common Name (CN)" value={subj.CN} onChange={v => setSubj(s => ({ ...s, CN: v }))} required />
//           <TextField label="Organization (O)" value={subj.O} onChange={v => setSubj(s => ({ ...s, O: v }))} />
//           <TextField label="Org Unit (OU)" value={subj.OU} onChange={v => setSubj(s => ({ ...s, OU: v }))} />
//           <TextField label="Locality (L)" value={subj.L} onChange={v => setSubj(s => ({ ...s, L: v }))} />
//           <TextField label="State (ST)" value={subj.ST} onChange={v => setSubj(s => ({ ...s, ST: v }))} />
//           <TextField label="Country (C)" value={subj.C} onChange={v => setSubj(s => ({ ...s, C: v }))} maxLength={2} />
//         </div>

//         <div className="rounded-xl bg-slate-50 p-3 text-sm">
//           <div>Subject DN preview:</div>
//           <div className="mt-1 font-mono">{subjectDn || '—'}</div>
//         </div>

//         {error && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700 text-sm">{error}</div>}

//         <div className="flex gap-3">
//           <button disabled={busy} className="btn btn-primary">{busy ? 'Working…' : 'Generate certificate'}</button>
//           <button type="reset" className="btn btn-outline" onClick={() => { setCsrId(null); setCsrPem(null); setLeaf(null); setError(null); }}>
//             Reset
//           </button>
//         </div>
//       </form>

//       {/* Results */}
//       {(csrId || leaf) && (
//         <div className="mt-8 grid gap-6 md:grid-cols-2">
//           <div className="card">
//             <div className="text-sm font-semibold">CSR (PEM)</div>
//             <textarea className="mt-2 h-64 w-full resize-none rounded-lg border border-slate-300 p-2 font-mono text-xs"
//               readOnly value={csrPem ?? '(no PEM returned)'} />
//             {csrPem && <div className="mt-3">
//               <button className="btn btn-outline" onClick={() => downloadText(`csr-${csrId}.pem`, csrPem!)}>Download CSR</button>
//             </div>}
//           </div>

//           {leaf && (
//             <div className="card">
//               <div className="text-sm font-semibold">Generated Certificate</div>
//               <div className="mt-2 text-sm">
//                 <div><span className="font-medium">Cert ID:</span> {leaf.id}</div>
//                 <div className="break-all"><span className="font-medium">Serial:</span> {leaf.serial?.slice?.(0, 16)}…</div>
//                 <div className="break-all"><span className="font-medium">Subject:</span> {leaf.subject}</div>
//                 <div className="break-all"><span className="font-medium">Issuer:</span> {leaf.issuer}</div>
//                 {/* Removed server path display */}
//               </div>
//               <div className="mt-3 flex gap-2">
//                 <button className="btn btn-outline" onClick={downloadCertPem}>Download Certificate</button>
//                 <button className="btn btn-outline" onClick={downloadChainPem}>Download Chain</button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Optional CTA towards the real goal */}
//       {leaf && (
//         <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm">
//           <div className="font-medium">Next step: Sign a document</div>
//           <div className="mt-1 text-slate-600">Use this certificate to sign a file on the server, then download the signature bundle.</div>
//           <div className="mt-3">
//             <a href="/sign" className="btn btn-primary">Go to Sign</a>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// function TextField(props: { label: string; value: string; onChange: (v: string) => void; required?: boolean; maxLength?: number }) {
//   return (
//     <label className="flex flex-col gap-1">
//       <span className="text-sm font-medium">{props.label}</span>
//       <input className="rounded-lg border border-slate-300 px-3 py-2"
//         value={props.value}
//         onChange={e => props.onChange(e.target.value)}
//         required={props.required}
//         maxLength={props.maxLength} />
//     </label>
//   )
// }


// src/pages/GenerateCertPage.tsx
import { useEffect, useMemo, useState } from 'react'
import { api, type IssueResp } from '../lib/api'
import type { KeyPair } from '../lib/types'
import CertificatesTable from '../components/CertificatesTable'

type SubjectForm = { CN: string; O: string; OU: string; L: string; ST: string; C: string }
const buildDN = (s: SubjectForm) => ['CN','OU','O','L','ST','C']
  .map(k => (s as any)[k] ? `${k}=${(s as any)[k]}` : '')
  .filter(Boolean).join(',')

export default function GenerateCertPage() {
  const [keys, setKeys] = useState<KeyPair[]>([])
  const [keyId, setKeyId] = useState<number | ''>('')
  const [days, setDays] = useState(365)
  const [subj, setSubj] = useState<SubjectForm>({ CN: '', O: 'DocSeal', OU: 'Users', L: 'Chicago', ST: 'Illinios', C: 'US' })
  const subjectDn = useMemo(() => buildDN(subj), [subj])

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [csrId, setCsrId] = useState<number | null>(null)
  const [csrPem, setCsrPem] = useState<string | null>(null)
  const [leaf, setLeaf] = useState<IssueResp | null>(null)

  // table refresh trigger
  const [refreshKey, setRefreshKey] = useState(0)

  // modal visibility
  const [formOpen, setFormOpen] = useState(false)

  useEffect(() => {
    api.getKeys().then(setKeys).catch(e => setError(String(e)))
  }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null); setBusy(true); setLeaf(null)

    try {
      if (!keyId) throw new Error('Select a key for the CSR.')
      if (!subj.CN) throw new Error('Common Name (CN) is required.')

      const csr = await api.createCsr({ keyId: Number(keyId), subjectDn })
      setCsrId(csr.id)

      try {
        const pem = await api.getCsrPem(csr.id)
        setCsrPem(pem ?? null)
      } catch {}

      const issued = await api.issueCert({ csrId: csr.id, days })
      setLeaf(issued)

      // refresh table + close modal
      setRefreshKey(k => k + 1)
      setFormOpen(false)
    } catch (err: any) {
      setError(err?.message ?? String(err))
    } finally {
      setBusy(false)
    }
  }

  function downloadText(filename: string, text: string) {
    const blob = new Blob([text], { type: 'application/x-pem-file' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <CertificatesTable
        leafOnly
        refreshKey={refreshKey}
        rightActions={
          <button className="btn btn-primary btn-xs" onClick={() => setFormOpen(true)}>
            Generate Certificate
          </button>
        }
      />

      {/* Optional: CSR preview after creation */}
      {/* {csrId && csrPem && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-sm font-semibold">Last CSR (PEM)</div>
          <textarea className="mt-2 h-48 w-full resize-none rounded-lg border border-slate-300 p-2 font-mono text-xs" readOnly value={csrPem} />
          <div className="mt-3">
            <button className="btn btn-outline" onClick={() => downloadText(`csr-${csrId}.pem`, csrPem!)}>Download CSR</button>
          </div>
        </div>
      )} */}

      {/* --- Generate Certificate FORM MODAL --- */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => !busy && setFormOpen(false)}>
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Generate Certificate</h2>
              <button className="btn btn-sm btn-outline" onClick={() => !busy && setFormOpen(false)} disabled={busy}>Close</button>
            </div>

            {error && <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

            <form onSubmit={onSubmit} className="grid gap-6">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-sm font-medium">Key (for CSR)</span>
                  <select
                    className="rounded-lg border border-slate-300 px-3 py-2"
                    value={keyId}
                    onChange={e => setKeyId(e.target.value ? Number(e.target.value) : '')}
                    required
                  >
                    <option value="">Select key…</option>
                    {keys.map(k => (
                      <option key={k.id} value={k.id}>
                        #{k.id} · {k.algorithm} {k.keySize} · {k.publicKeyFingerprint?.slice(0, 8)}…
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm font-medium">Validity (days)</span>
                  <input
                    type="number" min={1}
                    className="rounded-lg border border-slate-300 px-3 py-2"
                    value={days}
                    onChange={e => setDays(Number(e.target.value || '0'))}
                    required
                  />
                </label>
              </div>

              {/* Subject */}
              <div className="grid gap-4 md:grid-cols-3">
                <TextField label="Common Name (CN)" value={subj.CN} onChange={v => setSubj(s => ({ ...s, CN: v }))} required />
                <TextField label="Organization (O)" value={subj.O} onChange={v => setSubj(s => ({ ...s, O: v }))} />
                <TextField label="Org Unit (OU)" value={subj.OU} onChange={v => setSubj(s => ({ ...s, OU: v }))} />
                <TextField label="Locality (L)" value={subj.L} onChange={v => setSubj(s => ({ ...s, L: v }))} />
                <TextField label="State (ST)" value={subj.ST} onChange={v => setSubj(s => ({ ...s, ST: v }))} />
                <TextField label="Country (C)" value={subj.C} onChange={v => setSubj(s => ({ ...s, C: v }))} maxLength={2} />
              </div>

              <div className="rounded-xl bg-slate-50 p-3 text-sm">
                <div>Subject DN preview:</div>
                <div className="mt-1 font-mono">{subjectDn || '—'}</div>
              </div>

              <div className="flex gap-3">
                <button disabled={busy} className="btn btn-primary">{busy ? 'Working…' : 'Generate certificate'}</button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    if (busy) return
                    setSubj({ CN: '', O: 'DocSeal', OU: 'Users', L: 'Chicago', ST: 'Illinois', C: 'US' })
                    setKeyId('')
                    setDays(365)
                    setError(null)
                  }}
                  disabled={busy}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function TextField(props: { label: string; value: string; onChange: (v: string) => void; required?: boolean; maxLength?: number }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium">{props.label}</span>
      <input
        className="rounded-lg border border-slate-300 px-3 py-2"
        value={props.value}
        onChange={e => props.onChange(e.target.value)}
        required={props.required}
        maxLength={props.maxLength}
      />
    </label>
  )
}
