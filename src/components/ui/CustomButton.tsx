import React from "react";

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline";
    fullWidth?: boolean;
    icon?: React.ReactNode;
}

const CustomButton: React.FC<CustomButtonProps> = ({
    children,
    variant = "primary",
    fullWidth = false,
    icon,
    className = "",
    ...props
}) => {
    const baseClasses =
        "flex items-center justify-center gap-3 rounded-xl px-6 py-3.5 font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl";
    const variantClasses =
        variant === "primary"
            ? "bg-gradient-to-r from-[#2C3E50] to-[#4A5F7A] text-white hover:from-[#34495E] hover:to-[#2C3E50] border-2 border-transparent"
            : "border-2 border-[#2C3E50] text-[#2C3E50] bg-white/80 backdrop-blur-sm hover:bg-[#2C3E50] hover:text-white hover:border-[#2C3E50]";

    return (
        <button
            className={`${baseClasses} ${variantClasses} ${fullWidth ? "w-full" : ""} ${className}`}
            {...props}
        >
            {icon && <span className="text-lg">{icon}</span>}
            {children}
        </button>
    );
};

export default CustomButton;