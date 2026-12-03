import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer duration-150",
  {
    variants: {
      variant: {
        default:
          "bg-primary-700 text-white hover:bg-primary-800 shadow-xs",
        accent:
          "bg-accent-600 text-white hover:bg-accent-700 shadow-xs",
        destructive:
          "bg-danger-bg text-danger-text hover:bg-red-100 border border-red-200",
        outline:
          "border border-gray-300 bg-white text-gray-800 hover:border-primary-600 hover:text-primary-700",
        secondary:
          "bg-primary-50 text-primary-800 hover:bg-primary-100 border border-primary-200",
        ghost: "hover:bg-gray-100 text-gray-700 hover:text-gray-900",
        link: "text-primary-700 underline-offset-4 hover:underline",
      },
      size: {
        default: "px-4 py-2.5",
        sm: "h-9 rounded-lg px-3.5 text-xs",
        lg: "px-6 py-3 text-sm rounded-xl",
        icon: "h-10 w-10 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };
