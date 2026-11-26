import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getActiveBTechCsePrograms, type ActiveProgram } from './btechCsePrograms'

interface ProgramData {
  getProgramDataByCareerId: ActiveProgram[]
  careerId: string | null
  requestId: string | null
  isLoading: boolean
  isError: string | null
}

const initialState: ProgramData = {
  getProgramDataByCareerId: [],
  careerId: null,
  requestId: null,
  isLoading: false,
  isError: null,
}

export const getAllProgramByCareerId = createAsyncThunk<
  ActiveProgram[],
  string,
  { rejectValue: string }
>('getProgram-byCareerId', async (careerId, { rejectWithValue, signal }) => {
  try {
    return await getActiveBTechCsePrograms(careerId, signal)
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : 'Unable to load programs.')
  }
})

const getAllProgramByCareerIdSlice = createSlice({
  name: 'get-AllProgram-byCareerId',
  initialState,
  reducers: {
    resetProgramDataByCareerId: (state) => {
      state.getProgramDataByCareerId = []
      state.careerId = null
      state.requestId = null
      state.isLoading = false
      state.isError = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllProgramByCareerId.pending, (state, action) => {
        state.getProgramDataByCareerId = []
        state.careerId = action.meta.arg
        state.requestId = action.meta.requestId
        state.isLoading = true
        state.isError = null
      })
      .addCase(getAllProgramByCareerId.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return

        state.isLoading = false
        state.getProgramDataByCareerId = action.payload
      })
      .addCase(getAllProgramByCareerId.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return

        state.isLoading = false
        state.isError = action.payload ?? action.error.message ?? 'Unable to load programs.'
      })
  },
})

export const { resetProgramDataByCareerId } = getAllProgramByCareerIdSlice.actions
export const getAllProgramByCareerIdReducer = getAllProgramByCareerIdSlice.reducer
