import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import coreServicesApi from "../../components/interceptor/CoreServiceApi";
interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfSendWhatsappMsgToSalesrep: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfSendWhatsappMsgToSalesrep: "",
};

export const sendWhatsappMsgToSalesrep = createAsyncThunk<any, any>(
  "whatsapp/whatsappToSalesrep",
  async (leadCaptureId, { rejectWithValue }) => {
    const response = coreServicesApi.post(
      `api/crm/public/sendWhatsappMessage/salesrep/${leadCaptureId}`
    );
    toast.promise(response, {
      loading: "Loading",
      success: null,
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

const sendWhatsappMsgToSalesrepSlice = createSlice({
  name: "sendWhatsappMsgToSalesrep",
  initialState,
  reducers: {
    resetResponseofSendWhatsappMsgToSalesrep: (state) => {
      state.responseOfSendWhatsappMsgToSalesrep = "";
    },
    takeActionForSendWhatsappMsgToSalesrepFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendWhatsappMsgToSalesrep.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(sendWhatsappMsgToSalesrep.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfSendWhatsappMsgToSalesrep = action.payload;
      })
      .addCase(sendWhatsappMsgToSalesrep.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const {
  resetResponseofSendWhatsappMsgToSalesrep,
  takeActionForSendWhatsappMsgToSalesrepFormFields,
} = sendWhatsappMsgToSalesrepSlice.actions;
export const SendWhatsappMsgToSalesrepReducer =
  sendWhatsappMsgToSalesrepSlice.reducer;

//sendWhatsappMsgToSalesrep
