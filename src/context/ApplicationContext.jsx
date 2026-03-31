import { createContext, useContext, useReducer, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const ApplicationContext = createContext(null)

const SEED_DATA = [
{
id: '1',
company: 'Stripe',
role: 'Senior Frontend Engineer',
location: 'Remote',
salary: '180000',
platform: 'LinkedIn',
status: 'Interviewing',
appliedDate: '2024-05-01',
interviewDate: '2024-05-15',
notes: 'Had a great first call with the recruiter.',
bookmarked: true,
domain: 'stripe.com',
},
{
id: '2',
company: 'Vercel',
role: 'Staff Engineer',
location: 'San Francisco, CA',
salary: '220000',
platform: 'Company Website',
status: 'Applied',
appliedDate: '2024-05-10',
interviewDate: '',
notes: 'Dream job. Applied via their careers page.',
bookmarked: false,
domain: 'vercel.com',
},
{
id: '3',
company: 'Figma',
role: 'Product Engineer',
location: 'San Francisco, CA',
salary: '195000',
platform: 'Referral',
status: 'Offer',
appliedDate: '2024-04-20',
interviewDate: '2024-05-02',
notes: 'Got referred by a friend on the team.',
bookmarked: true,
domain: 'figma.com',
},
{
id: '4',
company: 'Notion',
role: 'React Engineer',
location: 'Remote',
salary: '165000',
platform: 'AngelList',
status: 'Rejected',
appliedDate: '2024-04-15',
interviewDate: '2024-04-28',
notes: 'Rejected after final round. Good feedback received.',
bookmarked: false,
domain: 'notion.so',
},
{
id: '5',
company: 'Linear',
role: 'Frontend Developer',
location: 'Remote',
salary: '155000',
platform: 'LinkedIn',
status: 'Applied',
appliedDate: '2024-05-12',
interviewDate: '',
notes: '',
bookmarked: false,
domain: 'linear.app',
},
{
id: '6',
company: 'Loom',
role: 'Senior React Developer',
location: 'New York, NY',
salary: '170000',
platform: 'Indeed',
status: 'Interviewing',
appliedDate: '2024-05-05',
interviewDate: '2024-05-20',
notes: 'Second round interview scheduled.',
bookmarked: true,
domain: 'loom.com',
},
]

function reducer(state, action) {
switch (action.type) {
case 'ADD':
return [...state, { ...action.payload, id: Date.now().toString() }]
case 'UPDATE':
return state.map(app => app.id === action.payload.id ? { ...app, ...action.payload } : app)
case 'DELETE':
return state.filter(app => app.id !== action.id)
case 'TOGGLE_BOOKMARK':
return state.map(app => app.id === action.id ? { ...app, bookmarked: !app.bookmarked } : app)
case 'LOAD':
return action.payload
default:
return state
}
}

export function ApplicationProvider({ children }) {
const [stored, setStored] = useLocalStorage('job-tracker-apps', SEED_DATA)
const [applications, dispatch] = useReducer(reducer, stored || [])

useEffect(() => {
setStored(applications)
}, [applications, setStored])

const addApplication = (data) => dispatch({ type: 'ADD', payload: data })
const updateApplication = (data) => dispatch({ type: 'UPDATE', payload: data })
const deleteApplication = (id) => dispatch({ type: 'DELETE', id })
const toggleBookmark = (id) => dispatch({ type: 'TOGGLE_BOOKMARK', id })

return (
<ApplicationContext.Provider value={{ applications, addApplication, updateApplication, deleteApplication, toggleBookmark }}>
{children}
</ApplicationContext.Provider>
)
}

export function useApplicationContext() {
const ctx = useContext(ApplicationContext)
if (!ctx) throw new Error('useApplicationContext must be used within ApplicationProvider')
return ctx
}
