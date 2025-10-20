"use client";

import React, { useState } from "react";
import CustomButton from "@/components/ui/CustomButton";
import { FcGoogle } from "react-icons/fc";
import { Mail, Eye, EyeOff } from "lucide-react";
import { signInWithPopup, signInWithEmailAndPassword, fetchSignInMethodsForEmail } from "firebase/auth";
import { auth, googleProvider } from "@/firebase/config";
import Image from "next/image";
import { useToast } from "@/hooks/useToast";
import ToastContainer from "@/components/ToastContainer";
import { getFriendlyErrorMessage } from "@/utils/errors";
import Link from "next/link";

const Login: React.FC = () => {
    const [showEmailField, setShowEmailField] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [isEmailLoading, setIsEmailLoading] = useState(false);
    const [showAccountModal, setShowAccountModal] = useState(false);
    const [pendingGoogleUser, setPendingGoogleUser] = useState<any>(null);

    const { toasts, addToast } = useToast();

    // ---------------- Google Login ----------------
    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true);
        try {
            // Trigger Google popup
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            // Check if the Google user already has a registered account
            const methods = await fetchSignInMethodsForEmail(auth, user.email!);

            if (methods.length === 0) {
                // User doesn’t have an existing account
                setPendingGoogleUser(user);
                setShowAccountModal(true);
                return;
            }

            // Existing account — login success
            addToast("Logged in successfully!", "success");
            console.log("Google user:", user);

        } catch (err: any) {
            console.error(err);
            addToast(getFriendlyErrorMessage(err), "error");
        } finally {
            setIsGoogleLoading(false);
        }
    };

    // ---------------- Confirm Account Creation ----------------
    const handleCreateGoogleAccount = async () => {
        if (!pendingGoogleUser) return;

        setShowAccountModal(false);
        addToast("Account created successfully!", "success");
        console.log("New Google account created:", pendingGoogleUser);

        // You could store user info in Firestore here if needed
        // e.g., await setDoc(doc(db, "users", pendingGoogleUser.uid), {...})

        setPendingGoogleUser(null);
    };

    // ---------------- Email Login ----------------
    const handleEmailLogin = async () => {
        if (!email || !password) return addToast("Enter email and password", "error");
        setIsEmailLoading(true);
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            addToast("Logged in successfully!", "success");
            console.log("Email user:", userCredential.user);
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

            {/* Account Creation Modal */}
            {showAccountModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl p-8 w-[90%] max-w-sm shadow-xl text-center">
                        <h2 className="text-xl font-semibold text-[#2C3E50] mb-3">
                            No Account Found
                        </h2>
                        <p className="text-gray-600 text-sm mb-6">
                            It seems this Google account doesn’t have an existing profile. Would you like to create one now?
                        </p>

                        <div className="flex gap-3 justify-center">
                            <CustomButton
                                variant="outline"
                                onClick={() => {
                                    setShowAccountModal(false);
                                    setPendingGoogleUser(null);
                                }}
                            >
                                Cancel
                            </CustomButton>
                            <CustomButton
                                onClick={handleCreateGoogleAccount}
                                className="bg-[#1ABC9C] text-white hover:bg-[#16a085]"
                            >
                                Create Account
                            </CustomButton>
                        </div>
                    </div>
                </div>
            )}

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
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#2C3E50] to-[#1ABC9C] bg-clip-text text-transparent mb-2">
                            Welcome Back!
                        </h1>
                        <p className="text-gray-600 text-sm">
                            Log in to access your account and manage your application seamlessly.
                        </p>
                    </div>

                    {/* Google Login */}
                    <CustomButton
                        fullWidth
                        variant="outline"
                        icon={<FcGoogle className="text-xl" />}
                        className="mb-4 hover:border-[#2C3E50]"
                        onClick={handleGoogleLogin}
                        disabled={isGoogleLoading}
                    >
                        {isGoogleLoading ? "Signing in..." : "Continue with Google"}
                    </CustomButton>

                    <div className="relative my-6 w-full">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">Or continue with</span>
                        </div>
                    </div>

                    {/* Email Login */}
                    <div className="w-full mb-4">
                        <CustomButton
                            fullWidth
                            variant="outline"
                            icon={<Mail className="w-5 h-5" />}
                            onClick={() => setShowEmailField((prev) => !prev)}
                            disabled={isEmailLoading}
                        >
                            Continue with Email
                        </CustomButton>

                        <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out mt-4 space-y-3 ${showEmailField ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                                }`}
                        >
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full border-2 border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#2C3E50] focus:ring-2 focus:ring-[#2C3E50]/20 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full border-2 border-gray-200 rounded-xl p-4 pr-12 focus:outline-none focus:border-[#2C3E50] focus:ring-2 focus:ring-[#2C3E50]/20 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#2C3E50] transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>

                            <CustomButton
                                fullWidth
                                className="mt-2"
                                onClick={handleEmailLogin}
                                disabled={isEmailLoading}
                            >
                                {isEmailLoading ? "Signing in..." : "Log In"}
                            </CustomButton>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="text-xs text-gray-500 mt-8 text-center">
                        By continuing, you agree to our{" "}
                        <span className="text-[#2C3E50] cursor-pointer hover:underline font-semibold">
                            Terms of Service
                        </span>{" "}
                        and{" "}
                        <span className="text-[#2C3E50] cursor-pointer hover:underline font-semibold">
                            Privacy Policy
                        </span>
                        .
                        <br />
                        Don’t have an account?{" "}
                        <Link
                            href="/Register"
                            className="text-[#1ABC9C] font-semibold hover:underline"
                        >
                            Register here
                        </Link>
                        .
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
