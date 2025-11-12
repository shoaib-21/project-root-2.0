// import type { KeyPair } from './types'


// async function http<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
// const res = await fetch(input, { headers: { 'Content-Type': 'application/json' }, ...init })
// if (!res.ok) {
// const text = await res.text().catch(() => '')
// throw new Error(text || `HTTP ${res.status}`)
// }
// return res.json() as Promise<T>
// }


// export const api = {
// getKeys: () => http<KeyPair[]>('/api/crypto/keys'),
// generateKey: (bits: number) => http<KeyPair>(`/api/crypto/generate-keypair?bits=${bits}`, { method: 'POST' }),
// getKey: (id: number) => http<KeyPair>(`/api/crypto/keys/${id}`),
// }



// // src/lib/api.ts
// import type { KeyPair } from './types'

// // ---- base URL handling ----
// // If you use Vite proxy for /api -> :8080, keep BASE=''.
// // If you want to call the backend directly, create .env with:
// //   VITE_API_BASE_URL=http://localhost:8080
// const BASE = import.meta.env.VITE_API_BASE_URL ?? ''

// // ---- tiny fetch helper ----
// async function http<T>(url: string, init?: RequestInit): Promise<T> {
//   const res = await fetch(`${BASE}${url}`, {
//     headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
//     ...init,
//   })
//   if (!res.ok) {
//     // try to surface API error text
//     const text = await res.text().catch(() => '')
//     throw new Error(text || `HTTP ${res.status}`)
//   }
//   // 204 no content?
//   if (res.status === 204) return undefined as unknown as T
//   return res.json() as Promise<T>
// }

// async function httpText(url: string, init?: RequestInit): Promise<string> {
//   const res = await fetch(`${BASE}${url}`, {
//     // DO NOT force JSON headers for plain text
//     ...(init ?? {}),
//   });
//   if (!res.ok) {
//     const text = await res.text().catch(() => '');
//     throw new Error(text || `HTTP ${res.status}`);
//   }
//   return res.text();
// }

// // ---- DTOs for new endpoints ----
// export type CsrCreateBody = {
//   keyId: number
//   subjectDn: string
//   includePem?: boolean // default true
// }

// export type CsrCreateResp = {
//   id: number
//   keyId: number
//   subjectDn: string
//   signatureAlgorithm: string
//   csrPath: string
//   pem?: string
// }

// export type IssueBody = {
  
//   csrId: number
//   days: number
// }

// export type IssueResp = {
//   id: number
//   serial: string
//   subject: string
//   issuer: string
//   path: string // server-side PEM path
// }

// // ---- API surface ----
// export const api = {
//   // keys
//   getKeys: () => http<KeyPair[]>('/api/crypto/keys'),
//   generateKey: (bits: number) =>
//     http<KeyPair>(`/api/crypto/generate-keypair?bits=${bits}`, { method: 'POST' }),
//   getKey: (id: number) => http<KeyPair>(`/api/crypto/keys/${id}`),

//   // csr
//   createCsr: (body: CsrCreateBody) =>
//     http<CsrCreateResp>('/api/crypto/csr', {
//       method: 'POST',
//       body: JSON.stringify({ includePem: true, ...body }),
//     }),

//   // issue leaf certificate from intermediate CA
// issueCert: (body: IssueBody) =>
//   http<IssueResp>('/api/crypto/issue', {
//     method: 'POST',
//     body: JSON.stringify(body),
//   }),

//   getCertPem: (id: number) => httpText(`/api/crypto/certificates/${id}/pem`),
//   getCertChain: (id: number) => httpText(`/api/crypto/certificates/${id}/chain`),
// }



// export type { KeyPair }
// export const listKeys = () => api.getKeys()
// export const createCsr = api.createCsr
// export const issueCert = api.issueCert



// src/lib/api.ts
import type { KeyPair } from './types'

// ---- base URL handling ----
const BASE = import.meta.env.VITE_API_BASE_URL ?? ''

// ---- tiny fetch helper ----
async function http<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }
  if (res.status === 204) return undefined as unknown as T
  return res.json() as Promise<T>
}

async function httpText(url: string, init?: RequestInit): Promise<string> {
  const res = await fetch(`${BASE}${url}`, {
    // don't force JSON headers for plain text
    ...(init ?? {}),
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }
  return res.text()
}

// ---- DTOs for new/existing endpoints ----
export type CsrCreateBody = {
  keyId: number
  subjectDn: string
  includePem?: boolean // default true
}

export type CsrCreateResp = {
  id: number
  keyId: number
  subjectDn: string
  signatureAlgorithm: string
  csrPath: string
  pem?: string
}

export type IssueBody = {
  csrId: number
  days: number
}

export type IssueResp = {
  id: number
  serial: string
  subject: string
  issuer: string
  path: string // server-side PEM path
  // optional extras your backend may add later:
  notBefore?: string
  notAfter?: string
  csrId?: number
  createdAt?: string
}

// ---- List models ----
export type Csr = {
  id: number
  keyId: number
  subject: string
  createdAt?: string
}

export type Cert = {
  id: number
  serial: string
  subject: string
  issuer: string
  notBefore?: string
  notAfter?: string
  isCa: boolean   
  // optional: for CSR linking & "Created At" column
  csrId?: number
  createdAt?: string
}

// ---- API surface ----
export const api = {
  // keys
  getKeys: () => http<KeyPair[]>('/api/crypto/keys'),
  generateKey: (bits: number) =>
    http<KeyPair>(`/api/crypto/generate-keypair?bits=${bits}`, { method: 'POST' }),
  getKey: (id: number) => http<KeyPair>(`/api/crypto/keys/${id}`),

  // csr
  createCsr: (body: CsrCreateBody) =>
    http<CsrCreateResp>('/api/crypto/csr', {
      method: 'POST',
      body: JSON.stringify({ includePem: true, ...body }),
    }),
  getCsrs: () => http<Csr[]>('/api/crypto/csr'),
  getCsrPem: (id: number) => httpText(`/api/crypto/csr/${id}/pem`),
  getCsrText: (id: number) => httpText(`/api/crypto/csr/${id}/text`),

  // issue leaf certificate from intermediate CA
  issueCert: (body: IssueBody) =>
    http<IssueResp>('/api/crypto/issue', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  // certificates
    getCerts: (leaf?: boolean) =>
    http<Cert[]>(`/api/crypto/certificates${leaf ? '?leaf=true' : ''}`),
  getCertText: (id: number) => httpText(`/api/crypto/certificates/${id}/text`),
  getCertPem:  (id: number) => httpText(`/api/crypto/certificates/${id}/pem`),
}

export type { KeyPair }
export const listKeys = () => api.getKeys()
export const createCsr = api.createCsr
export const issueCert = api.issueCert
