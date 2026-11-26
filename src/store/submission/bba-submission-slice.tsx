import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import { rmqApi } from "../../components/interceptor/RMQServiceApi";

interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfBba: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfBba: "",
};

export const submissionForBba = createAsyncThunk<any, any>("bba-submision", async (value, { rejectWithValue }) => {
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

const submissionBbaSlice = createSlice({
  name: "bba-submission",
  initialState,
  reducers: {
    resetResponseofBba: (state) => {
      state.responseOfBba = "";
    },
    takeActionForBbaFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submissionForBba.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submissionForBba.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfBba = action.payload;
      })
      .addCase(submissionForBba.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const { resetResponseofBba, takeActionForBbaFormFields } = submissionBbaSlice.actions;
export const submissionForBbaReducer = submissionBbaSlice.reducer;

//createEnquiryForBba
