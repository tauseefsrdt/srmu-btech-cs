import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getActiveBTechCsePrograms } from './btechCsePrograms'
import { getPublicCoreData } from './coreServicesApi'

export interface ActiveCareer {
  academicCareerId: number
  description: string
}

interface CareerData {
  allCareerData: ActiveCareer[]
  isLoading: boolean
  isError: string | null
}

const initialState: CareerData = {
  allCareerData: [],
  isLoading: false,
  isError: null,
}

function isActiveCareer(value: unknown): value is ActiveCareer {
  if (typeof value !== 'object' || value === null) return false

  return (
    'academicCareerId' in value &&
    typeof value.academicCareerId === 'number' &&
    'description' in value &&
    typeof value.description === 'string'
  )
}

export const getAllCareer = createAsyncThunk<
  ActiveCareer[],
  void,
  { rejectValue: string }
>('getAllCareerData', async (_, { rejectWithValue, signal }) => {
  try {
    const data = await getPublicCoreData('getAllActiveCareer')

    if (!Array.isArray(data) || !data.every(isActiveCareer)) {
      return rejectWithValue('Admissions service returned an unexpected program types response.')
    }

    const careersWithPrograms = await Promise.all(
      data.map(async (career) => ({
        career,
        programs: await getActiveBTechCsePrograms(String(career.academicCareerId), signal),
      })),
    )

    return careersWithPrograms
      .filter(({ programs }) => programs.length > 0)
      .map(({ career }) => career)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Unable to load program types.',
    )
  }
})

const getAllCareerSlice = createSlice({
  name: 'coreCareer-details',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllCareer.pending, (state) => {
        state.isLoading = true
        state.isError = null
      })
      .addCase(getAllCareer.fulfilled, (state, action) => {
        state.isLoading = false
        state.allCareerData = action.payload
      })
      .addCase(getAllCareer.rejected, (state, action) => {
        state.isLoading = false
        state.isError =
          action.payload ?? action.error.message ?? 'Unable to load program types.'
      })
  },
})

export const getAllCareerReducer = getAllCareerSlice.reducer
