import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import { rmqApi } from "../../components/interceptor/RMQServiceApi";

interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfAdmissions: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfAdmissions: "",
};

export const submissionForAdmission = createAsyncThunk<any, any>(
  "admision-submision",
  async (value, { rejectWithValue }) => {
    const response =  rmqApi.post("/rmq/v1/internalLeadCapture", value);
    toast.promise(response, {
      loading: "Loading",
      error: (e: any) => {
        // Extract the error message dynamically from response
        const message = e.response?.data?.error;
        const errorMessage = getMessageAfterColon(message) || "Error occurred while submitting";
        return errorMessage;
      },
      success: "Admission Form has been submitted successfully"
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

const submissionAdmissionSlice = createSlice({
  name: "admission-submission",
  initialState,
  reducers: {
    resetResponseofAdmission: (state) => {
      state.responseOfAdmissions = "";
    },
    takeActionForAdmissionFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submissionForAdmission.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(submissionForAdmission.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfAdmissions = action.payload;
      })
      .addCase(submissionForAdmission.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const { resetResponseofAdmission, takeActionForAdmissionFormFields } =
  submissionAdmissionSlice.actions;
export const submissionForAdmissionReducer = submissionAdmissionSlice.reducer;

//createEnquiryForAddmission
