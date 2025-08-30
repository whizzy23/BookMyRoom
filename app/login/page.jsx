'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useActionState } from "react";
import { toast } from "react-toastify";
import createSession from "../actions/createSession";
import { useAuth } from "@/context/authContext";
import { FaEnvelope, FaLock, FaSignInAlt, FaUserPlus } from "react-icons/fa";

const LoginPage = () => {
  const [state, formAction] = useActionState(createSession, {});
  const { isAuthenticated, setIsAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (state.error) toast.error(state.error);
    if (state.success) {
      toast.success('Welcome back! 🎉');
      setIsAuthenticated(true);
      router.push('/');
    }
  }, [state]);

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center animate-fade-in-down">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center shadow-large">
            <FaSignInAlt className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Sign in to your account to continue</p>
        </div>

        {/* Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-soft p-8 animate-fade-in-up">
          <form action={formAction} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaEnvelope className="w-4 h-4 text-primary-500" />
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
                <FaLock className="w-4 h-4 text-secondary-500" />
                <span>Password</span>
              </label>
              <input
                type="password"
                id="password"
                name="password"
                className="input-field"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="btn-primary w-full text-lg py-4 flex items-center justify-center space-x-3 group"
              >
                <FaSignInAlt className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>Sign In</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">New to BookMyRoom?</span>
              </div>
            </div>

            {/* Register Link */}
            <div className="text-center">
              <Link
                href="/register"
                className="btn-outline w-full flex items-center justify-center space-x-2 group"
              >
                <FaUserPlus className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                <span>Create Account</span>
              </Link>
            </div>
          </form>
        </div>

        {/* Footer Text */}
        <div className="text-center animate-fade-in-up">
          <p className="text-sm text-gray-500">
            By signing in, you agree to our{' '}
            <Link href="/terms" className="text-primary-600 hover:text-primary-700 font-medium">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-primary-600 hover:text-primary-700 font-medium">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;