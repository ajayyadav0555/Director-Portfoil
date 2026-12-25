
import React from "react";

interface CustomButtonProps {
  text: string;
  href: string;
  variant?: "primary" | "secondary";
}

const CustomButton = ({
  text,
  href,
  variant = "primary",
}: CustomButtonProps) => {
  const styles =
    variant === "primary"
      ? "bg-white text-black hover:bg-green-400"
      : "border border-white/30 text-white hover:border-white hover:bg-white hover:text-black";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-medium transition-all duration-300 ${styles}`}
    >
      {text}
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        ↗
      </span>
    </a>
  );
};

export default CustomButton;
