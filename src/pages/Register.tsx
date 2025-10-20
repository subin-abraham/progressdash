"use client";

import React, { useState } from "react";
import CustomButton from "@/components/ui/CustomButton";
import { FcGoogle } from "react-icons/fc";
import { Mail, Eye, EyeOff, User } from "lucide-react";
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/firebase/config";
import Image from "next/image";
import { useToast } from "@/hooks/useToast";
import ToastContainer from "@/components/ToastContainer";
import { getFriendlyErrorMessage } from "@/utils/errors";
import Link from "next/link";

const Register: React.FC = () => {
    const [showEmailField, setShowEmailField] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [isEmailLoading, setIsEmailLoading] = useState(false);

    const { toasts, addToast } = useToast();

    // ---------------- Google Sign-Up ----------------
    const handleGoogleSignup = async () => {
        setIsGoogleLoading(true);
        try {
            const result = await signInWithPopup(auth, googleProvider);
            addToast("Account created successfully!", "success");
            console.log("Google user:", result.user);
        } catch (err: any) {
            console.error(err);
            addToast(getFriendlyErrorMessage(err), "error");
        } finally {
            setIsGoogleLoading(false);
        }
    };

    // ---------------- Email Sign-Up ----------------
    const handleEmailSignup = async () => {
        if (!name || !email || !password) return addToast("Please fill all fields", "error");
        setIsEmailLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(userCredential.user, { displayName: name });
            addToast("Account created successfully!", "success");
            console.log("Registered user:", userCredential.user);
        } catch (err: any) {
            addToast(getFriendlyErrorMessage(err), "error");
        } finally {
            setIsEmailLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
            {/* Toasts */}
            <ToastContainer toasts={toasts} />

            <div className="w-full max-w-md shadow-2xl rounded-3xl overflow-hidden border border-gray-200 bg-white/80 backdrop-blur-sm">
                <div className="p-8 flex flex-col items-center text-center">
                    {/* Logo & Header */}
                    <div className="mb-8">
                        <div className="relative w-20 h-20 mx-auto mb-4">
                            <Image
                                src="/assets/Progress_Dash_Logo.png"
                                alt="App Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#1ABC9C] to-[#2C3E50] bg-clip-text text-transparent mb-2">
                            Create an Account
                        </h1>
                        <p className="text-gray-600 text-sm">
                            Join us and start managing your projects effortlessly.
                        </p>
                    </div>

                    {/* Google Signup */}
                    <CustomButton
                        fullWidth
                        variant="outline"
                        icon={<FcGoogle className="text-xl" />}
                        className="mb-4 hover:border-[#1ABC9C]"
                        onClick={handleGoogleSignup}
                        disabled={isGoogleLoading}
                    >
                        {isGoogleLoading ? "Signing up..." : "Sign Up with Google"}
                    </CustomButton>

                    <div className="relative my-6 w-full">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">Or continue with</span>
                        </div>
                    </div>

                    {/* Email Signup */}
                    <div className="w-full mb-4">
                        <CustomButton
                            fullWidth
                            variant="outline"
                            icon={<Mail className="w-5 h-5" />}
                            onClick={() => setShowEmailField((prev) => !prev)}
                            disabled={isEmailLoading}
                        >
                            Sign Up with Email
                        </CustomButton>

                        <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out mt-4 space-y-3 ${showEmailField ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                }`}
                        >
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full border-2 border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#1ABC9C] focus:ring-2 focus:ring-[#1ABC9C]/20 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                                <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            </div>

                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full border-2 border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#1ABC9C] focus:ring-2 focus:ring-[#1ABC9C]/20 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                            </div>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full border-2 border-gray-200 rounded-xl p-4 pr-12 focus:outline-none focus:border-[#1ABC9C] focus:ring-2 focus:ring-[#1ABC9C]/20 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#1ABC9C] transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>

                            <CustomButton
                                fullWidth
                                className="mt-2"
                                onClick={handleEmailSignup}
                                disabled={isEmailLoading}
                            >
                                {isEmailLoading ? "Signing up..." : "Register"}
                            </CustomButton>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="text-xs text-gray-500 mt-8 text-center">
                        Already have an account?{" "}
                        <Link
                            href="/"
                            className="text-[#1ABC9C] cursor-pointer hover:underline font-semibold"
                        >
                            Log In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
