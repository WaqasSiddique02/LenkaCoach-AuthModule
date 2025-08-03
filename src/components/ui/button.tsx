import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", children, ...props }, ref) => {
    let buttonClass = "btn"

    if (variant === "outline") {
      buttonClass += " btn-outline"
    } else if (variant === "default") {
      buttonClass += " btn-primary"
    }

    if (className) {
      buttonClass += ` ${className}`
    }

    return (
      <button className={buttonClass} ref={ref} {...props}>
        {children}
      </button>
    )
  },
)
Button.displayName = "Button"

export { Button }
