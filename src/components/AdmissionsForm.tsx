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
import { basePath } from '@/utils/assetPath'

interface SelectFieldProps {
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

function SelectField({ name, label, value, loading, error, options, onChange, onRetry, disabled }: SelectFieldProps) {
  return (
    <div className="form-field">
      <select
        aria-label={label}
        name={name}
        value={value}
        disabled={disabled || loading || options.length === 0}
        onChange={(e) => onChange(e.target.value)}
        required
      >
        <option value="">
          {loading ? <span style={{ color: "#000" }}> {label} </span> : error ? `Unable to load ${label.toLowerCase()}` : label}
        </option>
        {options.map((opt, idx) => (
          <option key={`${opt.value ?? idx}-${idx}`} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="form-error" role="alert">
          {error} <button type="button" onClick={onRetry}>Retry</button>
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
  const submissionState = useSelector((s: RootState) => s.createEnquiryForAddmission)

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
    } catch (err: any) {
      setSubmitError(err?.message || 'Error submitting enquiry')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <aside className="enquiry-card fc hx-f" id="form">
      <h2 className="fh">Admissions Open 2027‑28</h2>
      <p className="uf-s">Get scholarship details and a free call with an admissions expert.</p>

      <form className="enquiry-form" onSubmit={handleSubmit}>
        <input aria-label="Your name" autoComplete="name" name="name" placeholder="Name" required />
        <input aria-label="Email address" autoComplete="email" name="email" placeholder="Email" required type="email" />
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
          <SelectField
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

        <div className="form-select-row">
          <SelectField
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

