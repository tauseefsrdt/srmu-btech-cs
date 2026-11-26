import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import { rmqApi } from "../../components/interceptor/RMQServiceApi";

interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfBtech: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfBtech: "",
};

export const submissionForBtech = createAsyncThunk<any, any>("btech-submision", async (value, { rejectWithValue }) => {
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

const submissionBtechSlice = createSlice({
  name: "btech-submission",
  initialState,
  reducers: {
    takeActionForBtechFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
    resetResponseofBtech: (state) => {
      state.responseOfBtech = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submissionForBtech.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submissionForBtech.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfBtech = action.payload;
      })
      .addCase(submissionForBtech.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const { takeActionForBtechFormFields, resetResponseofBtech } = submissionBtechSlice.actions;
export const submissionForBtechReducer = submissionBtechSlice.reducer;

//createEnquiryForBtech
