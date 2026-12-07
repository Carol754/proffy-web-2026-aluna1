import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
}

export function Button({ title, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className="
        mt-10 flex items-center justify-center
        bg-green hover:bg-green-dark transition
        disabled:bg-gray-shape disabled:text-text-complement disabled:cursor-not-allowed
        cursor-pointer py-4 px-10 rounded-lg
        font-archivo-semibold text-base text-white
      "
      {...rest}
    >
      {title}
    </button>
  );
}