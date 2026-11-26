import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export interface AdmissionLead {
  name: string
  email: string
  phone: string
  academicCareerId: string
  academicProgramId: string
  coreStateId: string
  coreCityId: string
  leadSourceId: string | number
  gclid_field: string
}

interface AdmissionSubmissionState {
  isLoading: boolean
  isError: string | null
}

const initialState: AdmissionSubmissionState = {
  isLoading: false,
  isError: null,
}

const RMQ_SUBMISSION_URL =
  'https://crmservices.srmu.ac.in:4040/rmq/v1/internalLeadCapture'

async function getResponseError(response: Response): Promise<string> {
  const body = await response.text()
  if (body) {
    try {
      const data: unknown = JSON.parse(body)
      if (typeof data === 'object' && data !== null) {
        if ('error' in data && typeof data.error === 'string') return data.error
        if ('message' in data && typeof data.message === 'string') return data.message
      }
    } catch {
      return body.slice(0, 500)
    }
  }
  return `Request failed with status ${response.status}.`
}

export const submissionForAdmission = createAsyncThunk<
  void,
  AdmissionLead,
  { rejectValue: string }
>('admission-submission', async (lead, { rejectWithValue, signal }) => {
  try {
    const response = await fetch(RMQ_SUBMISSION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(lead),
      signal,
    })

    if (!response.ok) {
      return rejectWithValue(await getResponseError(response))
    }
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Unable to submit your enquiry.',
    )
  }
})

const admissionSubmissionSlice = createSlice({
  name: 'admission-submission',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(submissionForAdmission.pending, (state) => {
        state.isLoading = true
        state.isError = null
      })
      .addCase(submissionForAdmission.fulfilled, (state) => {
        state.isLoading = false
      })
      .addCase(submissionForAdmission.rejected, (state, action) => {
        state.isLoading = false
        state.isError =
          action.payload ?? action.error.message ?? 'Unable to submit your enquiry.'
      })
  },
})

export const submissionForAdmissionReducer = admissionSubmissionSlice.reducer
