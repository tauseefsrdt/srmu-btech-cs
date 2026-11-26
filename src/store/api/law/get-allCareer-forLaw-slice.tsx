import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import coreServicesApi from '../../../components/interceptor/CoreServiceApi';

interface allCareerType {
  allCareerByCourseDataForLaw: [];
  isLoading: boolean;
  isError: null | string;
}

const initialState: allCareerType = {
  allCareerByCourseDataForLaw: [],
  isLoading: false,
  isError: null,
};

export const getAllCareerByCourseNameForLaw = createAsyncThunk<any>(
  'getAllCareerByCourseNameDataForLaw',
  async (_, { rejectWithValue }) => {
    try {
      const response = await coreServicesApi.get(
        `api/crm/public/filteredCareerProgram/careers/btech-cs`,
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data.message || 'An error occurred.');
    }
  },
);

const getAllCareerByCourseNameForLawSlice = createSlice({
  name: 'coreCareerByCourseNameForLaw-details',
  initialState,
  reducers: {
    resetAllCareerByCourseNameForLaw: (state) => {
      state.allCareerByCourseDataForLaw = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCareerByCourseNameForLaw.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getAllCareerByCourseNameForLaw.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allCareerByCourseDataForLaw = action.payload;
      })
      .addCase(getAllCareerByCourseNameForLaw.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.error.message || 'Something went wrong';
      });
  },
});

export const { resetAllCareerByCourseNameForLaw } = getAllCareerByCourseNameForLawSlice.actions;
export const getAllCareerByCourseNameForLawReducer = getAllCareerByCourseNameForLawSlice.reducer;

// getAllCareerForLaw
