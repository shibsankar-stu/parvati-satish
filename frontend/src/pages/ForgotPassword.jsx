import { Link } from 'react-router-dom'
export default function ForgotPassword() {
  return <div className="mx-auto max-w-md px-4 py-16"><h1 className="font-display text-4xl">Forgot password</h1><p className="mt-4">Password reset is not available yet. Please contact the store for assistance.</p><Link className="text-copper" to="/contact">Contact the store</Link></div>
}
