import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import { rmqApi } from "../../components/interceptor/RMQServiceApi";

interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfAgri: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfAgri: "",
};

export const submissionForAgri = createAsyncThunk<any, any>("agri-submision", async (value, { rejectWithValue }) => {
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

const submissionAgriSlice = createSlice({
  name: "agri-submission",
  initialState,
  reducers: {
    takeActionForAgriFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
    resetResponseofAgri: (state) => {
      state.responseOfAgri = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submissionForAgri.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submissionForAgri.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfAgri = action.payload;
      })
      .addCase(submissionForAgri.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const { takeActionForAgriFormFields, resetResponseofAgri } = submissionAgriSlice.actions;
export const submissionForAgriReducer = submissionAgriSlice.reducer;

//createEnquiryForAgri
