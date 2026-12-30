// Step 3: shows everything the user entered. It only reads data.
export default function StepThree({ data, onBack, onSubmit }) {
  return (
    <div>
      <h3>Check your details</h3>
      <dl className="summary">
        <dt>Name</dt>
        <dd>{data.name}</dd>
        <dt>Email</dt>
        <dd>{data.email}</dd>
        <dt>Phone</dt>
        <dd>{data.phone}</dd>
        <dt>Language</dt>
        <dd>{data.language}</dd>
        <dt>Interests</dt>
        <dd>{data.interests.length > 0 ? data.interests.join(', ') : 'None selected'}</dd>
      </dl>
      <div className="row spread">
        <button className="secondary" onClick={onBack}>Back</button>
        <button onClick={onSubmit}>Submit</button>
      </div>
    </div>
  )
}
