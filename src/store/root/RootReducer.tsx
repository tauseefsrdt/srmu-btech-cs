
import { getAllCareerByCourseNameForBtechReducer } from "../api/btech/get-allCareer-forBtech-slice";
import { getAllProgramByCareerIdAndCourseNameForBtechReducer } from "../api/btech/get-allProgram-forBtech-slice";
import { getAllCareerReducer } from "../api/get-allCareer-slice";
import { getAllCityByStateIdReducer } from "../api/get-allCity-byStateId-slice";
import { getAllProgramByCareerIdReducer } from "../api/get-allprogram-byCareerId-slice";
import { getAllStateReducer } from "../api/get-allState-slice";
import { submissionForAdmissionReducer } from "../submission/admission-submission-slice";
import { submissionForAgriReducer } from "../submission/agri-submission-slice";
import { submissionForBbaReducer } from "../submission/bba-submission-slice";
import { submissionForBcaReducer } from "../submission/bca-submission-slice";
import { submissionForBiotechReducer } from "../submission/biotech-submission-slice";
import { submissionForBtechReducer } from "../submission/btech-submission-slice";
import { submissionForLawReducer } from "../submission/law-submission-slice";
import { submissionForMbaReducer } from "../submission/mba-submission-slice";
import uiSlice from "../ui/ui-slice";
import { SendWhatsappMsgToLeadReducer } from "../whatsapp/send-whatsapp-message-to-lead-slice";
import { SendWhatsappMsgToSalesrepReducer } from "../whatsapp/sendWhatsapp-message-to-salesrep-slice";

export const RootReducer = {
  ui: uiSlice,
  getAllCityByStateId: getAllCityByStateIdReducer,
  getAllStateData: getAllStateReducer,
  getAllCareerData: getAllCareerReducer,
  getAllProgramByCareerIdData: getAllProgramByCareerIdReducer,
  createEnquiryForAddmission: submissionForAdmissionReducer,
  createEnquiryForLaw: submissionForLawReducer,
  createEnquiryForBba: submissionForBbaReducer,
  createEnquiryForBca: submissionForBcaReducer,
  createEnquiryForMba: submissionForMbaReducer,
  createEnquiryForBiotech: submissionForBiotechReducer,
  createEnquiryForAgri: submissionForAgriReducer,
  createEnquiryForBtech: submissionForBtechReducer,
  sendWhatsappMsgToLead: SendWhatsappMsgToLeadReducer,
  sendWhatsappMsgToSalesrep: SendWhatsappMsgToSalesrepReducer,


  //btech
  getAllCareerForBtech: getAllCareerByCourseNameForBtechReducer,
  getAllProgramForBtech: getAllProgramByCareerIdAndCourseNameForBtechReducer,


};
