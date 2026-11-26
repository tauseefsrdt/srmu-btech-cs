import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import coreServicesApi from "../../../components/interceptor/CoreServiceApi";

interface allCareerType {
  allCareerByCourseDataForBtech: [];
  isLoading: boolean;
  isError: null | string;
}

const initialState: allCareerType = {
  allCareerByCourseDataForBtech: [],
  isLoading: false,
  isError: null,
};

export const getAllCareerByCourseNameForBtech = createAsyncThunk<any>(
  "getAllCareerByCourseNameDataForBtech",
  async (_, { rejectWithValue }) => {
    try {
      const response = await coreServicesApi.get(
        `api/crm/public/filteredCareerProgram/careers/btech`
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data.message || "An error occurred.");
    }
  }
);

const getAllCareerByCourseNameForBtechSlice = createSlice({
  name: "coreCareerByCourseNameForBtech-details",
  initialState,
  reducers: {
    resetAllCareerByCourseNameForBtech: (state) => {
      state.allCareerByCourseDataForBtech = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCareerByCourseNameForBtech.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getAllCareerByCourseNameForBtech.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allCareerByCourseDataForBtech = action.payload;
      })
      .addCase(getAllCareerByCourseNameForBtech.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.error.message || "Something went wrong";
      });
  },
});

export const { resetAllCareerByCourseNameForBtech } =
  getAllCareerByCourseNameForBtechSlice.actions;
export const getAllCareerByCourseNameForBtechReducer =
  getAllCareerByCourseNameForBtechSlice.reducer;

// getAllCareerForBtech
