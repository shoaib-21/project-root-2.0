import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedGradient from '../components/visuals/AnimatedGradient'
import FloatingArt from '../components/visuals/FloatingArt'
import Badge from '../components/common/Badge'

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: .6, delay: d } })

export default function HomePage() {
    return (
        <div className="relative">
            {/* HERO */}
            <section className="relative overflow-hidden">
                <AnimatedGradient />
                <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-20 md:grid-cols-2 md:py-28">
                    <div>
                        <motion.h1 {...fadeUp(0)} className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                            DocSeal - where documents earn trust
                        </motion.h1>
                        <motion.p {...fadeUp(.1)} className="mt-4 max-w-xl text-lg text-slate-600">
                            Generate keys, issue certificates, and sign files—locally and securely.
                        </motion.p>
                        <motion.div {...fadeUp(.2)} className="mt-8 flex flex-wrap gap-3">
                            <Link to="/keys" className="btn btn-primary">Generate Key Pair</Link>
                            <a href="#how" className="btn btn-outline">How it works</a>
                        </motion.div>

                        {/* Trust badges */}
                        <motion.ul {...fadeUp(.3)} className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600">
                            <li className="rounded-full bg-blue-50 px-3 py-1 text-blue-700"></li>
                            <li className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">Standards: X.509 · PKCS#10 · PKCS#7</li>
                            <li className="rounded-full bg-amber-50 px-3 py-1 text-amber-700"></li>
                        </motion.ul>
                    </div>

                    <motion.div {...fadeUp(.15)} className="relative mx-auto md:justify-self-end">
                        <FloatingArt />
                    </motion.div>
                </div>
            </section>

            {/* FEATURE CARDS */}
            <section className="mx-auto max-w-7xl px-4 py-14">
                <div className="grid gap-5 md:grid-cols-3">
                    {[
                        { t: 'Generate Keys', d: 'RSA keys created on the server; private key never leaves disk.' },
                        { t: 'Issue Certificates', d: 'Create CSRs and issue self-signed/dev CA certificates.' },
                        { t: 'Sign & Verify', d: 'CMS (PKCS#7) / JOSE verification flows.' },
                    ].map((c, i) => (
                        <motion.div key={c.t} {...fadeUp(i * 0.05)} className="card">
                            <h3 className="text-lg font-semibold">{c.t}</h3>
                            <p className="mt-2 text-sm text-slate-600">{c.d}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section id="how" className="mx-auto max-w-7xl px-4 pb-16">
                <motion.h2 {...fadeUp(0)} className="text-2xl font-bold">How it works</motion.h2>
                <div className="mt-6 grid gap-5 md:grid-cols-4">
                    {[
                        { n: 1, t: 'Generate', d: 'Create an RSA key pair.' },
                        { n: 2, t: 'CSR', d: 'Build a certificate signing request.' },
                        { n: 3, t: 'Issue', d: 'Issue a dev/self-signed certificate.' },
                        { n: 4, t: 'Seal', d: 'Sign files and verify signatures.' },
                    ].map((s, i) => (
                        <motion.div key={s.n} {...fadeUp(.05 + i * 0.05)} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">{s.n}</div>
                            <div className="font-semibold">{s.t}</div>
                            <div className="text-sm text-slate-600">{s.d}</div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* API DEMO TERMINAL */}
            <section className="mx-auto max-w-7xl px-4 pb-20">
                <motion.div {...fadeUp(0)} className="rounded-2xl border border-slate-200 bg-slate-900 p-4 text-slate-100 shadow-lg">
                    {`$ curl -X POST "/api/crypto/generate-keypair?bits=2048"
{ "id": 7, "algorithm": "RSA", "keySize": 2048, "publicKeyFingerprint": "a1b2…c9d0" }`}
                </motion.div>
                <motion.div {...fadeUp(.15)} className="mt-6 text-center">
                    <Link to="/keys" className="btn btn-primary">Create your first key</Link>
                </motion.div>
            </section>
        </div>
    )
}
