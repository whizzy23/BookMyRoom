'use client';
import { useEffect } from "react";
import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { createUser } from "../actions/createUser";
import Link from "next/link";
import { FaUser, FaEnvelope, FaLock, FaUserPlus, FaSignInAlt } from "react-icons/fa";

const RegisterPage = () => {
  const [state, formAction] = useActionState(createUser, {});
  const router = useRouter();

  useEffect(() => {
    if (state.error) toast.error(state.error);
    if (state.success) {
      toast.success('Account created successfully! 🎉 You can now log in.');
      router.push('/login');
    }
  }, [state]);

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center animate-fade-in-down">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-3xl flex items-center justify-center shadow-large">
            <FaUserPlus className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Join BookMyRoom</h2>
          <p className="text-gray-600">Create your account to get started</p>
        </div>

        {/* Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-soft p-8 animate-fade-in-up">
          <form action={formAction} className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaUser className="w-4 h-4 text-primary-500" />
                <span>Full Name</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="input-field"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaEnvelope className="w-4 h-4 text-secondary-500" />
                <span>Email Address</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="input-field"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaLock className="w-4 h-4 text-accent-500" />
                <span>Password</span>
              </label>
              <input
                type="password"
                id="password"
                name="password"
                className="input-field"
                placeholder="Create a strong password"
                required
              />
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <label
                htmlFor="confirm-password"
                className="block text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaLock className="w-4 h-4 text-warning-500" />
                <span>Confirm Password</span>
              </label>
              <input
                type="password"
                id="confirm-password"
                name="confirm-password"
                className="input-field"
                placeholder="Confirm your password"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="btn-secondary w-full text-lg py-4 flex items-center justify-center space-x-3 group"
              >
                <FaUserPlus className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>Create Account</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Already have an account?</span>
              </div>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <Link
                href="/login"
                className="btn-outline w-full flex items-center justify-center space-x-2 group"
              >
                <FaSignInAlt className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                <span>Sign In</span>
              </Link>
            </div>
          </form>
        </div>

        {/* Footer Text */}
        <div className="text-center animate-fade-in-up">
          <p className="text-sm text-gray-500">
            By creating an account, you agree to our{' '}
            <Link href="/terms" className="text-secondary-600 hover:text-secondary-700 font-medium">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-secondary-600 hover:text-secondary-700 font-medium">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;