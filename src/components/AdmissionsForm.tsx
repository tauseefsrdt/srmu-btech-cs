import { useState, type FormEvent } from 'react'

export interface SelectOption {
  value: string
  label: string
}

export interface AdmissionFormValues {
  name: string
  email: string
  phone: string
  academicCareerId: string
  academicProgramId: string
  coreStateId: string
  coreCityId: string
}

interface AdmissionsFormProps {
  careers: SelectOption[]
  programs: SelectOption[]
  states: SelectOption[]
  cities: SelectOption[]
  isSubmitting: boolean
  submitError: string | null
  careerLoading: boolean
  programLoading: boolean
  stateLoading: boolean
  cityLoading: boolean
  careerError: string | null
  programError: string | null
  stateError: string | null
  cityError: string | null
  onCareerChange: (careerId: string) => void
  onStateChange: (stateId: string) => void
  onRetryCareers: () => void
  onRetryPrograms: (careerId: string) => void
  onRetryStates: () => void
  onRetryCities: (stateId: string) => void
  onSubmit: (values: AdmissionFormValues) => Promise<void>
}

const getFieldValue = (data: FormData, name: string): string =>
  String(data.get(name) ?? '').trim()

function AdmissionsForm({
  careers,
  programs,
  states,
  cities,
  isSubmitting,
  submitError,
  careerLoading,
  programLoading,
  stateLoading,
  cityLoading,
  careerError,
  programError,
  stateError,
  cityError,
  onCareerChange,
  onStateChange,
  onRetryCareers,
  onRetryPrograms,
  onRetryStates,
  onRetryCities,
  onSubmit,
}: AdmissionsFormProps) {
  const [careerId, setCareerId] = useState('')
  const [programId, setProgramId] = useState('')
  const [stateId, setStateId] = useState('')
  const [cityId, setCityId] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    await onSubmit({
      name: getFieldValue(data, 'name'),
      email: getFieldValue(data, 'email'),
      phone: getFieldValue(data, 'phone'),
      academicCareerId: getFieldValue(data, 'career'),
      academicProgramId: getFieldValue(data, 'program'),
      coreStateId: getFieldValue(data, 'state'),
      coreCityId: getFieldValue(data, 'city'),
    })
  }

  return (
    <aside className="enquiry-card fc hx-f" id="form">
      <h2 className="fh">Admissions Open 2027‑28</h2>
      <p className="uf-s">Get scholarship details and a free call with an admissions expert.</p>
      <form className="enquiry-form" onSubmit={handleSubmit}>
        <input aria-label="Your name" autoComplete="name" name="name" placeholder="Name" required />
        <input
          aria-label="Email address"
          autoComplete="email"
          name="email"
          placeholder="Email"
          required
          type="email"
        />
        <input
          aria-label="Mobile number"
          autoComplete="tel-national"
          inputMode="numeric"
          maxLength={10}
          name="phone"
          pattern="[0-9]{10}"
          placeholder="Phone"
          required
          type="tel"
        />
        <div className="form-select-row">
          <div className="form-field">
            <select
              aria-label="Program type"
              disabled={careerLoading || careers.length === 0}
              name="career"
              onChange={(event) => {
                const nextCareerId = event.target.value
                setCareerId(nextCareerId)
                setProgramId('')
                onCareerChange(nextCareerId)
              }}
              required
              value={careerId}
            >
              <option value="">
                {careerLoading ? 'Loading program types...' : careerError ? 'Unable to load program types' : 'Program Type'}
              </option>
              {careers.map((career) => (
                <option key={career.value} value={career.value}>
                  {career.label}
                </option>
              ))}
            </select>
            {careerError && (
              <p className="form-error" role="alert">
                {careerError} <button onClick={onRetryCareers} type="button">Retry</button>
              </p>
            )}
          </div>
          <div className="form-field">
            <select
              aria-label="Program"
              disabled={!careerId || programLoading || programs.length === 0}
              name="program"
              onChange={(event) => setProgramId(event.target.value)}
              required
              value={programId}
            >
              <option value="">
                {programLoading ? 'Loading programs...' : programError ? 'Unable to load programs' : 'Program'}
              </option>
              {programs.map((program) => (
                <option key={program.value} value={program.value}>
                  {program.label}
                </option>
              ))}
            </select>
            {programError && (
              <p className="form-error" role="alert">
                {programError}{' '}
                <button onClick={() => onRetryPrograms(careerId)} type="button">Retry</button>
              </p>
            )}
          </div>
        </div>
        <div className="form-select-row">
          <div className="form-field">
            <select
              aria-label="State"
              disabled={stateLoading || states.length === 0}
              name="state"
              onChange={(event) => {
                const nextStateId = event.target.value
                setStateId(nextStateId)
                setCityId('')
                onStateChange(nextStateId)
              }}
              required
              value={stateId}
            >
              <option value="">
                {stateLoading ? 'Loading states...' : stateError ? 'Unable to load states' : 'State'}
              </option>
              {states.map((state) => (
                <option key={state.value} value={state.value}>
                  {state.label}
                </option>
              ))}
            </select>
            {stateError && (
              <p className="form-error" role="alert">
                {stateError} <button onClick={onRetryStates} type="button">Retry</button>
              </p>
            )}
          </div>
          <div className="form-field">
            <select
              aria-label="City"
              disabled={!stateId || cityLoading || cities.length === 0}
              name="city"
              onChange={(event) => setCityId(event.target.value)}
              required
              value={cityId}
            >
              <option value="">
                {cityLoading ? 'Loading cities...' : cityError ? 'Unable to load cities' : 'City'}
              </option>
              {cities.map((city) => (
                <option key={city.value} value={city.value}>
                  {city.label}
                </option>
              ))}
            </select>
            {cityError && (
              <p className="form-error" role="alert">
                {cityError} <button onClick={() => onRetryCities(stateId)} type="button">Retry</button>
              </p>
            )}
          </div>
        </div>
        <label className="form-consent cb">
          <input defaultChecked name="consent" required type="checkbox" />
          <span>
            I authorise SRMU and its representatives to Call, SMS, Email or WhatsApp me about its
            programmes and offers. This consent overrides any registration for DNC / NDNC.
          </span>
        </label>
        {submitError && (
          <p className="form-submit-error" role="alert">
            {submitError}
          </p>
        )}
        <button className="button b" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Submitting...' : 'Apply Now'} <span aria-hidden="true">→</span>
        </button>
      </form>
      <p className="form-phone">
        Our counsellor will call you shortly. Or call <a href="tel:18001026004">1800-102-6004</a>
      </p>
    </aside>
  )
}

export default AdmissionsForm
