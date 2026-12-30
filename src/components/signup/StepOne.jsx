// Step 1: personal info. It has no state of its own: values come from the
// parent through data, and typing sends them back up through onChange.
export default function StepOne({ data, onChange, onNext }) {
  // trim() means a field with only spaces still counts as empty.
  const isComplete = data.name.trim() && data.email.trim() && data.phone.trim()

  // Using a form makes the browser check the email format before onSubmit runs.
  function handleSubmit(event) {
    event.preventDefault()
    onNext()
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Personal info</h3>
      <label className="field">
        Name
        <input
          type="text"
          autoComplete="name"
          value={data.name}
          onChange={(event) => onChange('name', event.target.value)}
        />
      </label>
      <label className="field">
        Email
        <input
          type="email"
          autoComplete="email"
          value={data.email}
          onChange={(event) => onChange('email', event.target.value)}
        />
      </label>
      <label className="field">
        Phone
        <input
          type="tel"
          autoComplete="tel"
          value={data.phone}
          onChange={(event) => onChange('phone', event.target.value)}
        />
      </label>
      <div className="row end">
        <button type="submit" disabled={!isComplete}>Next</button>
      </div>
    </form>
  )
}
