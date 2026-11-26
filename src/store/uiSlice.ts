import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface UiState {
  selectedSpecialization: number | null
  selectedProgram: number
}

const initialState: UiState = {
  selectedSpecialization: null,
  selectedProgram: 0,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    selectSpecialization(state, action: PayloadAction<number>) {
      state.selectedSpecialization = action.payload
    },
    selectProgram(state, action: PayloadAction<number>) {
      state.selectedProgram = action.payload
    },
  },
})

export const { selectProgram, selectSpecialization } = uiSlice.actions
export default uiSlice.reducer
