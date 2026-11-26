import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import coreServicesApi from "../../../components/interceptor/CoreServiceApi";

interface ProgramType {
  getProgramDataByCareerIdAndCourseNameForBtech: [];
  isLoading: boolean;
  isError: null | string;
}

const initialState: ProgramType = {
  getProgramDataByCareerIdAndCourseNameForBtech: [],
  isLoading: true,
  isError: null,
};

export const getAllProgramByCareerIdAndCourseNameForBtech = createAsyncThunk<any | string, any>(
  "getProgram-byCareerIdAndCourseNameForBtech",
  async (CareerId, { rejectWithValue }) => {
    try {
      const response = await coreServicesApi.get(`api/crm/public/filteredCareerProgram/program/btech/${CareerId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data.message || "An error occurred.");
    }
  }
);

const getAllProgramByCareerIdAndCourseNameForBtechSlice = createSlice({
  name: "get-AllProgram-byCareerIdByCourseNameForBtech",
  initialState,
  reducers: {
    resetProgramDataByCareerIdAndCourseNameForBtech: (state) => {
      state.getProgramDataByCareerIdAndCourseNameForBtech = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllProgramByCareerIdAndCourseNameForBtech.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getAllProgramByCareerIdAndCourseNameForBtech.fulfilled, (state, action) => {
        state.isLoading = false;
        state.getProgramDataByCareerIdAndCourseNameForBtech = action.payload;
      })
      .addCase(getAllProgramByCareerIdAndCourseNameForBtech.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.error.message || "Something went wrong";
      });
  },
});

export const { resetProgramDataByCareerIdAndCourseNameForBtech } = getAllProgramByCareerIdAndCourseNameForBtechSlice.actions;
export const getAllProgramByCareerIdAndCourseNameForBtechReducer = getAllProgramByCareerIdAndCourseNameForBtechSlice.reducer;

// getAllProgramForBtech
