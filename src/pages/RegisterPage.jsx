import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const steps = ['Account', 'Security', 'Confirm']

export default function RegisterPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })
  const [isRegistered, setIsRegistered] = useState(false)

  const nav = useNavigate()

  
  const validateStep = () => {
    if (step === 0) {
      return (
        form.name.trim() !== '' &&
        form.email.trim() !== '' &&
        form.phone.trim() !== ''
      )
    }
    if (step === 1) {
      return (
        form.password.trim() !== '' &&
        form.confirmPassword.trim() !== '' &&
        form.password === form.confirmPassword
      )
    }
    return true
  }

  const next = () => {
    if (validateStep()) {
      setStep(s => Math.min(s + 1, steps.length - 1))
    }
  }

  const prev = () => setStep(s => Math.max(s - 1, 0))

  const handleSubmit = (e) => {
    e.preventDefault()

   
    localStorage.setItem("user", JSON.stringify({
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: form.password
    }))

    
    setIsRegistered(true)
  }

  return (
    <div className="container py-8">
      <div className="card p-6 max-w-xl mx-auto">

        {!isRegistered ? (
          <>
            
            <div className="flex gap-2 mb-6">
              {steps.map((s, i) => (
                <div
                  key={s}
                  className={`flex-1 h-2 rounded-full ${
                    i <= step ? 'bg-pink-500' : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>

            
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {step === 0 && (
                <>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full rounded-xl px-3 py-2 border bg-white dark:bg-slate-800 dark:text-white"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className="w-full rounded-xl px-3 py-2 border bg-white dark:bg-slate-800 dark:text-white"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    className="w-full rounded-xl px-3 py-2 border bg-white dark:bg-slate-800 dark:text-white"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                  />
                </>
              )}

              
              {step === 1 && (
                <>
                  <input
                    type="password"
                    required
                    placeholder="New Password"
                    className="w-full rounded-xl px-3 py-2 border bg-white dark:bg-slate-800 dark:text-white"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                  />
                  <input
                    type="password"
                    required
                    placeholder="Confirm Password"
                    className="w-full rounded-xl px-3 py-2 border bg-white dark:bg-slate-800 dark:text-white"
                    value={form.confirmPassword}
                    onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                  />
                  {form.password && form.confirmPassword && form.password !== form.confirmPassword && (
                    <p className="text-red-500 text-sm">Passwords do not match</p>
                  )}
                </>
              )}

             
              {step === 2 && (
                <div className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                  <p><strong>Name:</strong> {form.name}</p>
                  <p><strong>Email:</strong> {form.email}</p>
                  <p><strong>Phone:</strong> {form.phone}</p>
                  <p><strong>Password:</strong> {'•'.repeat(form.password.length)}</p>
                </div>
              )}

              
              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={prev}
                  disabled={step === 0}
                  className="px-4 py-2 rounded-xl border dark:border-slate-700"
                >
                  Back
                </button>
                {step < 2 ? (
                  <button
                    type="button"
                    onClick={next}
                    disabled={!validateStep()}
                    className={`px-4 py-2 rounded-xl transition ${
                      validateStep()
                        ? 'bg-pink-500 text-white hover:bg-pink-600'
                        : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white transition"
                  >
                    Create Account
                  </button>
                )}
              </div>
            </form>
          </>
        ) : (
          
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-green-600">🎉 Registration Successful!</h2>
            <p className="text-slate-600 dark:text-slate-300">
              Your account has been created successfully.  
              Please login to continue.
            </p>
            <button
              onClick={() => nav('/login')}
              className="px-6 py-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white transition"
            >
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
