import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getPublicCoreData } from './coreServicesApi'

export interface ActiveCity {
  coreCityId: number
  name: string
}

interface CityData {
  getCityDataByStateId: ActiveCity[]
  stateId: string | null
  requestId: string | null
  isLoading: boolean
  isError: string | null
}

const initialState: CityData = {
  getCityDataByStateId: [],
  stateId: null,
  requestId: null,
  isLoading: false,
  isError: null,
}

function isActiveCity(value: unknown): value is ActiveCity {
  if (typeof value !== 'object' || value === null) return false

  return (
    'coreCityId' in value &&
    typeof value.coreCityId === 'number' &&
    'name' in value &&
    typeof value.name === 'string'
  )
}

export const getAllCityByStateId = createAsyncThunk<
  ActiveCity[],
  string,
  { rejectValue: string }
>('getCity-byId', async (stateId, { rejectWithValue, signal }) => {
  try {
    const data = await getPublicCoreData(
      `getAllActiveCityByStateId/${encodeURIComponent(stateId)}`,
      signal,
    )

    if (!Array.isArray(data) || !data.every(isActiveCity)) {
      return rejectWithValue('Admissions service returned an unexpected cities response.')
    }

    return data
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : 'Unable to load cities.')
  }
})

const getAllCityByStateIdSlice = createSlice({
  name: 'get-AllStateByid',
  initialState,
  reducers: {
    resetCityDataByStateId: (state) => {
      state.getCityDataByStateId = []
      state.stateId = null
      state.requestId = null
      state.isLoading = false
      state.isError = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCityByStateId.pending, (state, action) => {
        state.getCityDataByStateId = []
        state.stateId = action.meta.arg
        state.requestId = action.meta.requestId
        state.isLoading = true
        state.isError = null
      })
      .addCase(getAllCityByStateId.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return

        state.isLoading = false
        state.getCityDataByStateId = action.payload
      })
      .addCase(getAllCityByStateId.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return

        state.isLoading = false
        state.isError = action.payload ?? action.error.message ?? 'Unable to load cities.'
      })
  },
})

export const { resetCityDataByStateId } = getAllCityByStateIdSlice.actions
export const getAllCityByStateIdReducer = getAllCityByStateIdSlice.reducer
