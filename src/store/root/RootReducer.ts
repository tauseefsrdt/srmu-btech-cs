import { getAllCareerReducer } from '../api/get-allCareer-slice'
import { getAllCityByStateIdReducer } from '../api/get-allCity-byStateId-slice'
import { getAllProgramByCareerIdReducer } from '../api/get-allprogram-byCareerId-slice'
import { getAllStateReducer } from '../api/get-allState-slice'
import { submissionForAdmissionReducer } from '../submission/admission-submission-slice'
import uiReducer from '../uiSlice'

export const rootReducer = {
  ui: uiReducer,
  getAllStateData: getAllStateReducer,
  getAllCareerData: getAllCareerReducer,
  getAllCityByStateId: getAllCityByStateIdReducer,
  getAllProgramByCareerIdData: getAllProgramByCareerIdReducer,
  createEnquiryForAddmission: submissionForAdmissionReducer,
}
