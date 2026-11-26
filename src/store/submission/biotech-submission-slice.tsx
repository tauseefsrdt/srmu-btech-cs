import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import { rmqApi } from "../../components/interceptor/RMQServiceApi";

interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfBiotech: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfBiotech: "",
};

export const submissionForBiotech = createAsyncThunk<any, any>("biotech-submision", async (value, { rejectWithValue }) => {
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
});

const submissionBiotechSlice = createSlice({
  name: "biotech-submission",
  initialState,
  reducers: {
    takeActionForBiotechFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
    resetResponseofBiotech: (state) => {
      state.responseOfBiotech = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submissionForBiotech.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submissionForBiotech.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfBiotech = action.payload;
      })
      .addCase(submissionForBiotech.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const { takeActionForBiotechFormFields, resetResponseofBiotech } = submissionBiotechSlice.actions;
export const submissionForBiotechReducer = submissionBiotechSlice.reducer;

//createEnquiryForBiotech
