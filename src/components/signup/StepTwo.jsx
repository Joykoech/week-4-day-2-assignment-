const LANGUAGES = ['English', 'Swahili', 'Both']
const INTERESTS = ['Technology', 'Business', 'Design', 'Science']

// Step 2: preferences.
export default function StepTwo({ data, onChange, onBack, onNext }) {
  // Removes the interest if it is already chosen, otherwise adds it.
  // Both ways build a new array.
  function toggleInterest(interest) {
    const interests = data.interests.includes(interest)
      ? data.interests.filter((item) => item !== interest)
      : [...data.interests, interest]
    onChange('interests', interests)
  }

  return (
    <div>
      <h3>Preferences</h3>
      <fieldset>
        <legend>Preferred language</legend>
        {/* Sharing one name means only one radio can be selected */}
        {LANGUAGES.map((language) => (
          <label key={language} className="option">
            <input
              type="radio"
              name="language"
              checked={data.language === language}
              onChange={() => onChange('language', language)}
            />
            {language}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Interests</legend>
        {INTERESTS.map((interest) => (
          <label key={interest} className="option">
            <input
              type="checkbox"
              checked={data.interests.includes(interest)}
              onChange={() => toggleInterest(interest)}
            />
            {interest}
          </label>
        ))}
      </fieldset>
      <div className="row spread">
        <button className="secondary" onClick={onBack}>Back</button>
        <button onClick={onNext}>Next</button>
      </div>
    </div>
  )
}
