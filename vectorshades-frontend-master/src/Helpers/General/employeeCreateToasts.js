import { toast } from 'react-toastify'

// Success toast, plus a warning when the welcome (set-password) email could not be sent.
export const showEmployeeCreatedToasts = (res) => {
    toast.success("Employee Created Successfully")
    const email = res?.data?.response?.onboardingEmail
    if (email && !email.sent) {
        toast.warning(
            `The welcome email to ${email.to || 'the employee'} could not be sent. ` +
            `Check the email address, or share the login details with the employee directly.`,
            { autoClose: false }
        )
        if (email.error) console.log('[onboarding-email]', email.error)
    }
}

export const showEmployeeCreateError = (err) => {
    console.log(err?.message)
    toast.error(err?.response?.data?.message || "Employee added Failed")
}
