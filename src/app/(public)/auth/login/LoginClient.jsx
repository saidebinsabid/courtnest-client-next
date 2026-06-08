"use client";

import React, { Suspense } from "react";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { FaGoogle, FaFacebookF, FaTwitter } from "react-icons/fa";
import Lottie from "lottie-react";
import loginAnimation from "@/assets/login.json";
import Logo from "@/components/ui/Logo";
import useAuth from "@/hooks/useAuth";
import { toast } from "react-toastify";

function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  
  const { signInUser, setLoading, createUserGoogle, setUser } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const from = searchParams.get("from") || "/";

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const result = await signInUser(data.email, data.password);
      const user = result.user;
      setUser({
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
      });
      toast.success("Login successful");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const user = await createUserGoogle();
      setUser(user);
      toast.success("Google login successful");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-white text-black px-4 -mt-24 lg:-mt-28 pt-32 lg:pt-40 pb-20 min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-lg overflow-hidden max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 border border-gray-100">
        {/* Left - Lottie */}
        <div className="bg-gray-100 p-6 flex items-center justify-center">
          <Lottie animationData={loginAnimation} className="w-72 md:w-full" />
        </div>

        {/* Right - Form */}
        <div className="p-8 md:p-12 space-y-6">
          {/* Logo + Heading */}
          <div className="text-center">
            <div className="mb-4 flex flex-col items-center gap-3">
              <Logo tone="light" />
              <h2 className="text-2xl font-bold font-poppins text-zinc-800">
                Welcome Back
              </h2>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your court, your time. Log in to access personalized bookings,
              updates, and manage your court sessions with ease and confidence.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                name="email"
                id="email"
                placeholder="Email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Enter a valid email address",
                  },
                })}
                className="w-full px-4 py-2 border-b bg-transparent border-gray-300 focus:outline-none focus:border-primary text-black"
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                name="password"
                type="password"
                id="password"
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="w-full px-4 py-2 border-b bg-transparent border-gray-300 focus:outline-none focus:border-primary text-black"
              />
              {errors.password && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-2 font-semibold bg-primary text-black border border-primary hover:bg-transparent transition-all duration-300 rounded-xl cursor-pointer"
            >
              Login
            </button>
          </form>

          {/* Register Link */}
          <p className="text-sm text-gray-600 text-center">
            Don’t have an account?{" "}
            <Link
              href="/auth/register"
              className="text-primary font-medium hover:underline"
            >
              Register
            </Link>
          </p>

          {/* Social Login */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="rounded-full p-2 border text-[#DB4437] border-gray-300 hover:bg-[#DB4437]/10 transition cursor-pointer"
            >
              <FaGoogle size={18} />
            </button>
            <button type="button" className="rounded-full p-2 border text-[#4267B2] border-gray-300 hover:bg-[#4267B2]/10 transition cursor-not-allowed">
              <FaFacebookF size={18} />
            </button>
            <button type="button" className="rounded-full p-2 border text-[#1DA1F2] border-gray-300 hover:bg-[#1DA1F2]/10 transition cursor-not-allowed">
              <FaTwitter size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
