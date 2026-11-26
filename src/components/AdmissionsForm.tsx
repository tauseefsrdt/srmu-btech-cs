'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '@/store'
import { getAllCareer } from '@/store/api/get-allCareer-slice'
import { getAllCityByStateId, resetCityDataByStateId } from '@/store/api/get-allCity-byStateId-slice'
import { getAllProgramByCareerId, resetProgramDataByCareerId } from '@/store/api/get-allprogram-byCareerId-slice'
import { getAllState } from '@/store/api/get-allState-slice'
import { submissionForAdmission } from '@/store/submission/admission-submission-slice'
import { getStoredGclid } from '@/utils/gclid'

interface SelectFieldProps {
  id: string
  name: string
  label: string
  value: string
  loading: boolean
  error: string | null
  options: { value: string | number; label: string }[]
  onChange: (val: string) => void
  onRetry: () => void
  disabled?: boolean
}

function SelectField({
  id,
  name,
  label,
  value,
  loading,
  error,
  options,
  onChange,
  onRetry,
  disabled,
}: SelectFieldProps) {
  return (
    <div className="form-field">
      <select
        id={id}
        aria-label={label}
        name={name}
        value={value}
        disabled={disabled || loading || options.length === 0}
        onChange={(e) => onChange(e.target.value)}
        required
      >
        <option value="">
          {loading ? `Loading ${label.toLowerCase()}...` : error ? `Unable to load ${label.toLowerCase()}` : label}
        </option>
        {options.map((opt, idx) => (
          <option key={`${opt.value ?? idx}-${idx}`} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="form-error" role="alert">
          {error}{' '}
          <button type="button" onClick={onRetry}>
            Retry
          </button>
        </p>
      )}
    </div>
  )
}

export default function AdmissionsForm() {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const statesState = useSelector((s: RootState) => s.getAllStateData)
  const careersState = useSelector((s: RootState) => s.getAllCareerData)
  const citiesState = useSelector((s: RootState) => s.getAllCityByStateId)
  const programsState = useSelector((s: RootState) => s.getAllProgramByCareerIdData)

  const states = Array.isArray(statesState?.allStateData) ? statesState.allStateData : []
  const careers = Array.isArray(careersState?.allCareerData) ? careersState.allCareerData : []
  const cities = Array.isArray(citiesState?.getCityDataByStateId) ? citiesState.getCityDataByStateId : []
  const programs = Array.isArray(programsState?.getProgramDataByCareerId) ? programsState.getProgramDataByCareerId : []

  const stateLoading = Boolean(statesState?.isLoading)
  const careerLoading = Boolean(careersState?.isLoading)
  const cityLoading = Boolean(citiesState?.isLoading)
  const programLoading = Boolean(programsState?.isLoading)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [gclid, setGclid] = useState('')

  const stateError = statesState?.isError ?? null
  const careerError = careersState?.isError ?? null
  const cityError = citiesState?.isError ?? null
  const programError = programsState?.isError ?? null

  const [careerId, setCareerId] = useState('')
  const [programId, setProgramId] = useState('')
  const [stateId, setStateId] = useState('')
  const [cityId, setCityId] = useState('')

  useEffect(() => {
    void dispatch(getAllState())
    void dispatch(getAllCareer())
    setGclid(getStoredGclid() || '')
  }, [dispatch])

  const handleCareerChange = (id: string) => {
    setCareerId(id)
    setProgramId('')
    dispatch(resetProgramDataByCareerId())
    if (id) void dispatch(getAllProgramByCareerId(id))
  }

  const handleStateChange = (id: string) => {
    setStateId(id)
    setCityId('')
    dispatch(resetCityDataByStateId())
    if (id) void dispatch(getAllCityByStateId(id))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const get = (key: string) => String(form.get(key) ?? '').trim()

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const result = await dispatch(
        submissionForAdmission({
          name: get('name'),
          email: get('email'),
          phone: get('phone'),
          academicCareerId: get('career'),
          academicProgramId: get('program'),
          coreStateId: get('state'),
          coreCityId: get('city'),
          leadSourceId: new URLSearchParams(window.location.search).get('utm_campaign') ?? 94,
          gclid_field: getStoredGclid(),
        })
      )

      if (submissionForAdmission.fulfilled.match(result)) {
        router.push('/thank-you?submitted=1')
      } else {
        const errorPayload = result.payload as string | undefined
        setSubmitError(errorPayload || (result.error?.message ?? 'Error submitting enquiry'))
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error submitting enquiry'
      setSubmitError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fc hx-f uf" id="form">
      <div id="fm">
        <span className="fh">Admissions Open 2027‑28</span>
        <p className="uf-s">Get scholarship details and a free call with an admissions expert.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="hidden"
            name="gclid_field"
            value={gclid}
            readOnly
          />
          <input
            id="nm"
            aria-label="Your name"
            autoComplete="name"
            name="name"
            placeholder="Name"
            required
          />
          <input
            id="em"
            aria-label="Email address"
            autoComplete="email"
            name="email"
            placeholder="Email"
            required
            type="email"
          />
          <input
            id="ph"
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

          <div className="f2">
            <SelectField
              id="pt"
              name="career"
              label="Program Type"
              value={careerId}
              loading={careerLoading}
              error={careerError}
              options={careers.map((c: any) => ({
                value: c.academicCareerId ?? c.id,
                label: c.description ?? c.name,
              }))}
              onChange={handleCareerChange}
              onRetry={() => void dispatch(getAllCareer())}
            />
            <SelectField
              id="pr"
              name="program"
              label="Program"
              value={programId}
              disabled={!careerId}
              loading={programLoading}
              error={programError}
              options={programs.map((p: any) => ({
                value: p.academicProgramId ?? p.id,
                label: p.name ?? p.description,
              }))}
              onChange={setProgramId}
              onRetry={() => void dispatch(getAllProgramByCareerId(careerId))}
            />
          </div>

          <div className="f2">
            <SelectField
              id="st"
              name="state"
              label="State"
              value={stateId}
              loading={stateLoading}
              error={stateError}
              options={states.map((s: any) => ({
                value: s.coreStateId ?? s.id ?? s.stateId,
                label: s.name ?? s.description,
              }))}
              onChange={handleStateChange}
              onRetry={() => void dispatch(getAllState())}
            />
            <SelectField
              id="ct"
              name="city"
              label="City"
              value={cityId}
              disabled={!stateId}
              loading={cityLoading}
              error={cityError}
              options={cities.map((c: any) => ({
                value: c.coreCityId ?? c.id ?? c.cityId,
                label: c.name ?? c.description,
              }))}
              onChange={setCityId}
              onRetry={() => void dispatch(getAllCityByStateId(stateId))}
            />
          </div>

          <label className="cb" htmlFor="cs">
            <input id="cs" defaultChecked name="consent" required type="checkbox" />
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

          <button className="b" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Submitting...' : 'Apply Now'}
          </button>
        </form>
      </div>
    </div>
  )
}
