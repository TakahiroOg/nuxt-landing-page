export interface ContactForm { name: string; email: string; message: string }
export type ContactErrors = Partial<Record<keyof ContactForm, string>>

export function validateContact(form: ContactForm): ContactErrors {
  const errors: ContactErrors = {}
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.'
  if (form.message.trim().length < 10) errors.message = 'Tell us a little more (at least 10 characters).'
  return errors
}
