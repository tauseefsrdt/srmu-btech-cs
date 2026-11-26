import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import { rmqApi } from "../../components/interceptor/RMQServiceApi";


interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfMba: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfMba: "",
};

export const submissionForMba = createAsyncThunk<any, any>("mba-submision", async (value, { rejectWithValue }) => {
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

const submissionMbaSlice = createSlice({
  name: "mba-submission",
  initialState,
  reducers: {
    resetResponseofMba: (state) => {
      state.responseOfMba = "";
    },
    takeActionForMbaFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submissionForMba.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submissionForMba.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfMba = action.payload;
      })
      .addCase(submissionForMba.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const { resetResponseofMba, takeActionForMbaFormFields } = submissionMbaSlice.actions;
export const submissionForMbaReducer = submissionMbaSlice.reducer;

//createEnquiryForMba
