import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import coreServicesApi from '../../../components/interceptor/CoreServiceApi';

interface ProgramType {
  getProgramDataByCareerIdAndCourseNameForLaw: [];
  isLoading: boolean;
  isError: null | string;
}

const initialState: ProgramType = {
  getProgramDataByCareerIdAndCourseNameForLaw: [],
  isLoading: true,
  isError: null,
};

export const getAllProgramByCareerIdAndCourseNameForLaw = createAsyncThunk<any | string, any>(
  'getProgram-byCareerIdAndCourseNameForLaw',
  async (CareerId, { rejectWithValue }) => {
    try {
      const response = await coreServicesApi.get(
        `api/crm/public/filteredCareerProgram/program/law/${CareerId}`,
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data.message || 'An error occurred.');
    }
  },
);

const getAllProgramByCareerIdAndCourseNameForLawSlice = createSlice({
  name: 'get-AllProgram-byCareerIdByCourseNameForLaw',
  initialState,
  reducers: {
    resetProgramDataByCareerIdAndCourseNameForLaw: (state) => {
      state.getProgramDataByCareerIdAndCourseNameForLaw = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllProgramByCareerIdAndCourseNameForLaw.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getAllProgramByCareerIdAndCourseNameForLaw.fulfilled, (state, action) => {
        state.isLoading = false;
        state.getProgramDataByCareerIdAndCourseNameForLaw = action.payload;
      })
      .addCase(getAllProgramByCareerIdAndCourseNameForLaw.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.error.message || 'Something went wrong';
      });
  },
});

export const { resetProgramDataByCareerIdAndCourseNameForLaw } =
  getAllProgramByCareerIdAndCourseNameForLawSlice.actions;
export const getAllProgramByCareerIdAndCourseNameForLawReducer =
  getAllProgramByCareerIdAndCourseNameForLawSlice.reducer;

// getAllProgramForLaw
