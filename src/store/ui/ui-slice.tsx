import { createSlice } from "@reduxjs/toolkit";

interface uiState {
  isSentOtp: boolean;
  isOtpValue: any;
//   resetOtp: any;
}
const initialState: uiState = {
  isSentOtp: false,
  isOtpValue: "",
//   resetOtp: "",
};
const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    onIsSentOtp: (state) => {
      state.isSentOtp = true;
    },
    onResetOtpInput: (state) => {
      state.isSentOtp = false;
    },
  
  },
});
export const UiSliceActions = uiSlice.actions;
export default uiSlice.reducer;
