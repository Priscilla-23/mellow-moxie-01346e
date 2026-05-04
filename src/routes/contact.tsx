import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, MessageSquare, User, Send, Instagram, Facebook, Twitter, Youtube, CheckCircle2 } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function ContactPage() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/contact-form.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...fields }),
    })
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-600 to-red-700 text-white py-16 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-black mb-3">Get in Touch</h1>
        <p className="text-white/85 text-lg max-w-xl mx-auto">
          Feel free to reach out for questions, feedback, or recipe suggestions.
        </p>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-black text-stone-800 mb-6">Contact Details</h2>

            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-orange-100">
                  <Mail className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-stone-700 mb-0.5">Email</div>
                  <a href="mailto:pb13@gmail.com" className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                    pb13@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-orange-100">
                  <MessageSquare className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-stone-700 mb-0.5">Message</div>
                  <p className="text-stone-500 text-sm">
                    Feel free to reach out for questions, feedback, or recipe suggestions.
                  </p>
                </div>
              </div>
            </div>

            <h3 className="font-bold text-stone-700 mb-3 text-sm uppercase tracking-wide">Follow Us</h3>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="p-3 rounded-xl bg-stone-100 hover:bg-orange-100 hover:text-orange-600 text-stone-500 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-lg border border-stone-100 p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-black text-stone-800 mb-2">Message Sent!</h3>
                  <p className="text-stone-500">
                    Thank you for reaching out. We'll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-black text-stone-800 mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <input type="hidden" name="form-name" value="contact" />

                    <div>
                      <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                        Your Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type="text"
                          name="name"
                          value={fields.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          required
                          className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-stone-700 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type="email"
                          name="email"
                          value={fields.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                          className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-stone-700 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                        Message
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-4 w-4 h-4 text-stone-400" />
                        <textarea
                          name="message"
                          value={fields.message}
                          onChange={handleChange}
                          placeholder="Your message, question, or recipe suggestion…"
                          required
                          rows={5}
                          className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-stone-700 text-sm resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
                    >
                      {loading ? 'Sending…' : <><Send className="w-4 h-4" /> Send Message</>}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
