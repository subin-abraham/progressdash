export const getFriendlyErrorMessage = (error: any): string => {
    if (!error?.code) return "Something went wrong. Please try again.";

    switch (error.code) {
        case "auth/user-not-found":
            return "No account found with this email.";
        case "auth/wrong-password":
            return "Incorrect password. Please try again.";
        case "auth/invalid-email":
            return "Invalid email address.";
        case "auth/invalid-credential":
            return "Invalid credentials.";
        case "auth/popup-closed-by-user":
            return "Popup closed before completing login.";
        case "auth/cancelled-popup-request":
            return "Login cancelled. Please try again.";
        default:
            return error.message || "Something went wrong. Please try again.";
    }
};
