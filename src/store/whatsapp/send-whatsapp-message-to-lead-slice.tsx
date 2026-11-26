import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getMessageAfterColon } from "../../utils/getErrorMessage";
import coreServicesApi from "../../components/interceptor/CoreServiceApi";
interface initialStateType {
  isLoading: boolean;
  isError: string | null;
  resetAction: any;
  responseOfSendWhatsappMsgToLead: any;
}

const initialState: initialStateType = {
  isLoading: true,
  isError: null,
  resetAction: "",
  responseOfSendWhatsappMsgToLead: "",
};

export const sendWhatsappMsgToLead = createAsyncThunk<any, any>(
  "whatsapp/whatsappToLead",
  async ({ leadCaptureId, phone }, { rejectWithValue }) => {
    const response = coreServicesApi.post(
      `api/crm/public/sendWhatsappMessage/lead/${leadCaptureId}/${phone}`
    );
    toast.promise(response, {
      loading: "Loading",
      success: "Whatsapp Message Send Successfully",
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

const sendWhatsappMsgToLeadSlice = createSlice({
  name: "sendWhatsappMsgToLead",
  initialState,
  reducers: {
    resetResponseofSendWhatsappMsgToLead: (state) => {
      state.responseOfSendWhatsappMsgToLead = "";
    },
    takeActionForSendWhatsappMsgToLeadFormFields: (state, action) => {
      state.resetAction = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendWhatsappMsgToLead.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(sendWhatsappMsgToLead.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseOfSendWhatsappMsgToLead = action.payload;
      })
      .addCase(sendWhatsappMsgToLead.rejected, (state, action) => {
        state.isError = action.error.message || "error occured";
      });
  },
});

export const {
  resetResponseofSendWhatsappMsgToLead,
  takeActionForSendWhatsappMsgToLeadFormFields,
} = sendWhatsappMsgToLeadSlice.actions;
export const SendWhatsappMsgToLeadReducer = sendWhatsappMsgToLeadSlice.reducer;

//sendWhatsappMsgToLead
