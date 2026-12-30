import { useState } from 'react'
import StepOne from './StepOne'
import StepTwo from './StepTwo'
import StepThree from './StepThree'

const TOTAL_STEPS = 3
const EMPTY_FORM = { name: '', email: '', phone: '', language: 'English', interests: [] }

// The parent holds ALL the form state. A step disappears from the page when
// the user moves on, so keeping the data here means it is never lost.
export default function SignupForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Copies the form data and replaces one field.
  // [field] uses the variable's value as the property name.
  function updateField(field, value) {
    setFormData({ ...formData, [field]: value })
  }

  const goNext = () => setStep(step + 1)
  const goBack = () => setStep(step - 1)

  function handleSubmit() {
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
  }

  function startAgain() {
    setFormData(EMPTY_FORM)
    setStep(1)
    setIsSubmitted(false)
  }

  if (isSubmitted) {
    return (
      <section className="card">
        <h2>Sign up</h2>
        <p className="success" role="status">Thanks, {formData.name}! You're signed up.</p>
        <button className="secondary" onClick={startAgain}>Start again</button>
      </section>
    )
  }

  return (
    <section className="card">
      <h2>Sign up</h2>
      <p>Step {step} of {TOTAL_STEPS}</p>
      <progress value={step} max={TOTAL_STEPS} aria-label="Signup progress" />

      {step === 1 && <StepOne data={formData} onChange={updateField} onNext={goNext} />}
      {step === 2 && (
        <StepTwo data={formData} onChange={updateField} onBack={goBack} onNext={goNext} />
      )}
      {step === 3 && <StepThree data={formData} onBack={goBack} onSubmit={handleSubmit} />}
    </section>
  )
}
