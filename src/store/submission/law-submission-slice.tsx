import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import { rmqApi } from "../../components/interceptor/RMQServiceApi";

interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfLaw: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfLaw: "",
};

export const submissionForLaw = createAsyncThunk<any, any>(
  "law-submision",
  async (value, { rejectWithValue }) => {
  const response = rmqApi.post("/rmq/v1/internalLeadCapture", value);
    toast.promise(response, {
      loading: "Loading",
      success: "Enquiry has been Successfully Sent!",
      error: (e: any) => {
        // Extract the error message dynamically from response
        const message = e.response?.data?.error;
        const errorMessage =
          getMessageAfterColon(message) || "Error occurred while submitting";
        return errorMessage;
      },
    });
    return response
      .then((res) => {
        return res.data;
      })
      .catch((e: any) => {
        console.error(e.message);
        return rejectWithValue(e.message);
      });
  }
);

const submissionLawSlice = createSlice({
  name: "law-submission",
  initialState,
  reducers: {
    resetResponseofLaw: (state) => {
      state.responseOfLaw = "";
    },
    takeActionForLawFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submissionForLaw.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submissionForLaw.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfLaw = action.payload;
      })
      .addCase(submissionForLaw.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const { resetResponseofLaw, takeActionForLawFormFields } =
  submissionLawSlice.actions;
export const submissionForLawReducer = submissionLawSlice.reducer;

//createEnquiryForLaw
