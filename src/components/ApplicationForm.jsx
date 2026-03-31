import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { applicationSchema } from '../utils/validation'
import { STATUS_OPTIONS, PLATFORM_OPTIONS } from '../utils/constants'
import Input from './ui/Input'
import Select from './ui/Select'
import Button from './ui/Button'

export default function ApplicationForm({ defaultValues, onSubmit, onCancel, isEdit = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(applicationSchema),
    defaultValues: defaultValues || {
      company: '',
      role: '',
      location: '',
      salary: '',
      platform: '',
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      interviewDate: '',
      notes: '',
      domain: '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="Company *" placeholder="e.g. Stripe" error={errors.company?.message} {...register('company')} />
        <Input label="Domain" placeholder="e.g. stripe.com" error={errors.domain?.message} {...register('domain')} />
        <Input label="Role *" placeholder="e.g. Senior Frontend Engineer" error={errors.role?.message} {...register('role')} />
        <Input label="Location *" placeholder="e.g. Remote" error={errors.location?.message} {...register('location')} />
        <Input label="Salary (annual)" placeholder="e.g. 150000" error={errors.salary?.message} {...register('salary')} />
        <Select label="Platform *" options={PLATFORM_OPTIONS} placeholder="Select platform" error={errors.platform?.message} {...register('platform')} />
        <Select label="Status *" options={STATUS_OPTIONS} placeholder="Select status" error={errors.status?.message} {...register('status')} />
        <Input label="Applied Date *" type="date" error={errors.appliedDate?.message} {...register('appliedDate')} />
        <Input label="Interview Date" type="date" error={errors.interviewDate?.message} {...register('interviewDate')} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-surface-700">Notes</label>
        <textarea
          className="w-full bg-white border border-surface-200 hover:border-surface-300 rounded-xl px-3.5 py-2.5 text-sm text-surface-900 placeholder-surface-400 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
          rows={3}
          placeholder="Any notes about this application..."
          {...register('notes')}
        />
      </div>
      <div className="flex gap-3 pt-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1 sm:flex-none">Cancel</Button>
        )}
        <Button type="submit" disabled={isSubmitting} className="flex-1 sm:flex-none">
          {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Application'}
        </Button>
      </div>
    </form>
  )
}