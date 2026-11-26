import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import { rmqApi } from "../../components/interceptor/RMQServiceApi";

interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfBca: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfBca: "",
};

export const submissionForBca = createAsyncThunk<any, any>("bca-submision", async (value, { rejectWithValue }) => {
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

const submissionBcaSlice = createSlice({
  name: "bca-submission",
  initialState,
  reducers: {
    resetResponseofBca: (state) => {
      state.responseOfBca = "";
    },
    takeActionForBcaFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submissionForBca.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submissionForBca.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfBca = action.payload;
      })
      .addCase(submissionForBca.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const { resetResponseofBca, takeActionForBcaFormFields } = submissionBcaSlice.actions;
export const submissionForBcaReducer = submissionBcaSlice.reducer;

//createEnquiryForBca
