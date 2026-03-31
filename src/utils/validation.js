import * as yup from 'yup'

export const applicationSchema = yup.object({
  company:       yup.string().required('Company is required'),
  role:          yup.string().required('Role is required'),
  location:      yup.string().required('Location is required'),
  salary:        yup.string().matches(/^\d*$/, 'Salary must be a number').nullable(),
  platform:      yup.string().required('Platform is required'),
  status:        yup.string().oneOf(['Applied', 'Interviewing', 'Offer', 'Rejected']).required('Status is required'),
  appliedDate:   yup.string().required('Applied date is required'),
  interviewDate: yup.string().nullable(),
  notes:         yup.string().nullable(),
  domain:        yup.string().nullable(),
})