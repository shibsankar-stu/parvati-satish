export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())
}

export function isIndianPhone(value) {
  return /^[6-9]\d{9}$/.test(String(value).replace(/\s+/g, ''))
}

export function isPincode(value) {
  return /^[1-9][0-9]{5}$/.test(String(value).trim())
}

export function required(value) {
  return String(value || '').trim().length > 0
}

export function minLength(value, n) {
  return String(value || '').trim().length >= n
}

export function validateCheckout(form) {
  const errors = {}
  if (!required(form.name)) errors.name = 'Please enter your full name'
  if (!isIndianPhone(form.phone)) errors.phone = 'Enter a valid 10-digit mobile number'
  if (form.email && !isEmail(form.email)) errors.email = 'Enter a valid email address'
  if (!required(form.address)) errors.address = 'Delivery address is required'
  if (!required(form.city)) errors.city = 'City is required'
  if (!required(form.state)) errors.state = 'Please select a state'
  if (!isPincode(form.pincode)) errors.pincode = 'Enter a valid 6-digit PIN code'
  return errors
}

export function validateLogin(form) {
  const errors = {}
  if (!isEmail(form.email)) errors.email = 'Enter a valid email'
  if (!minLength(form.password, 8)) errors.password = 'Password must be at least 8 characters'
  return errors
}

export function validateRegister(form) {
  const errors = {}
  if (!required(form.name)) errors.name = 'Name is required'
  if (!isEmail(form.email)) errors.email = 'Enter a valid email'
  if (form.phone && !isIndianPhone(form.phone)) errors.phone = 'Enter a valid 10-digit mobile'
  if (!minLength(form.password, 8)) errors.password = 'Password must be at least 8 characters'
  if (form.password !== form.confirm) errors.confirm = 'Passwords do not match'
  return errors
}

export function validateContact(form) {
  const errors = {}
  if (!required(form.name)) errors.name = 'Name is required'
  if (!isEmail(form.email) && !isIndianPhone(form.phone)) {
    errors.email = 'Provide a valid email or phone'
  }
  if (!minLength(form.message, 10)) errors.message = 'Please write a short message'
  return errors
}
