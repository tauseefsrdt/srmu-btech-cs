import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getPublicCoreData } from './coreServicesApi'

export interface ActiveState {
  coreStateId: number
  name: string
}

interface StateData {
  allStateData: ActiveState[]
  isLoading: boolean
  isError: string | null
}

const initialState: StateData = {
  allStateData: [],
  isLoading: false,
  isError: null,
}

function isActiveState(value: unknown): value is ActiveState {
  if (typeof value !== 'object' || value === null) return false

  return (
    'coreStateId' in value &&
    typeof value.coreStateId === 'number' &&
    'name' in value &&
    typeof value.name === 'string'
  )
}

export const getAllState = createAsyncThunk<ActiveState[], void, { rejectValue: string }>(
  'getAllStateData',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getPublicCoreData('getAllActiveState')

      if (!Array.isArray(data) || !data.every(isActiveState)) {
        return rejectWithValue('Admissions service returned an unexpected states response.')
      }

      return data
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unable to load states.')
    }
  },
)

const getAllStateSlice = createSlice({
  name: 'coreState-details',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllState.pending, (state) => {
        state.isLoading = true
        state.isError = null
      })
      .addCase(getAllState.fulfilled, (state, action) => {
        state.isLoading = false
        state.allStateData = action.payload
      })
      .addCase(getAllState.rejected, (state, action) => {
        state.isLoading = false
        state.isError = action.payload ?? action.error.message ?? 'Unable to load states.'
      })
  },
})

export const getAllStateReducer = getAllStateSlice.reducer
