import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { login, signup, requestPasswordRecovery } from '@netlify/identity'
import { useIdentity } from '@/lib/identity-context'
import { ChefHat, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

type Mode = 'login' | 'signup' | 'forgot'

function LoginPage() {
  const { user, ready } = useIdentity()
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null)

  if (ready && user) {
    navigate({ to: '/saved-recipes' })
    return null
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      await login(email, password)
      navigate({ to: '/saved-recipes' })
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Login failed. Please check your credentials.' })
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      await signup(email, password, { full_name: name })
      setMessage({ type: 'success', text: `A confirmation email has been sent to ${email}. Please click the link to activate your account.` })
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Signup failed. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      await requestPasswordRecovery(email)
      setMessage({ type: 'success', text: `Password reset link sent to ${email}. Check your inbox.` })
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Failed to send reset email.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-stone-100 overflow-hidden">
          {/* Top bar */}
          <div className="bg-gradient-to-r from-orange-600 to-red-600 p-8 text-white text-center">
            <ChefHat className="w-12 h-12 mx-auto mb-3" />
            <h1 className="text-2xl font-black">
              {mode === 'login' ? 'Welcome Back' : mode === 'signup' ? 'Join the Community' : 'Reset Password'}
            </h1>
            <p className="text-white/80 text-sm mt-1">
              {mode === 'login' ? 'Sign in to access your saved recipes' :
               mode === 'signup' ? 'Create an account to save your favourite recipes' :
               'Enter your email to receive a reset link'}
            </p>
          </div>

          {/* Tabs (login / signup) */}
          {mode !== 'forgot' && (
            <div className="flex border-b border-stone-100">
              <button
                onClick={() => { setMode('login'); setMessage(null) }}
                className={`flex-1 py-3 text-sm font-semibold transition-colors ${mode === 'login' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-stone-500 hover:text-stone-700'}`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setMode('signup'); setMessage(null) }}
                className={`flex-1 py-3 text-sm font-semibold transition-colors ${mode === 'signup' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-stone-500 hover:text-stone-700'}`}
              >
                Create Account
              </button>
            </div>
          )}

          <div className="p-8">
            {/* Message */}
            {message && (
              <div className={`mb-5 px-4 py-3 rounded-xl text-sm ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                {message.text}
              </div>
            )}

            <form onSubmit={mode === 'login' ? handleLogin : mode === 'signup' ? handleSignup : handleForgot} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-stone-700 text-sm"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-stone-700 text-sm"
                  />
                </div>
              </div>

              {mode !== 'forgot' && (
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      minLength={8}
                      className="w-full pl-10 pr-10 py-2.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-stone-700 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {mode === 'login' && (
                <div className="text-right">
                  <button type="button" onClick={() => { setMode('forgot'); setMessage(null) }} className="text-xs text-orange-600 hover:text-orange-700">
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-colors"
              >
                {loading ? 'Please wait…' : (
                  <>
                    {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Send Reset Link'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {mode === 'forgot' && (
              <button onClick={() => { setMode('login'); setMessage(null) }} className="w-full mt-4 text-sm text-stone-500 hover:text-stone-700">
                ← Back to Sign In
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-stone-400 mt-6">
          Authentication is powered by Netlify Identity.{' '}
          <span className="text-stone-500">Works on deployed sites only.</span>
        </p>
      </div>
    </div>
  )
}
