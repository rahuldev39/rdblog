import { Check } from "lucide-react";
import clsx from "clsx";

function Checkboxe({label,
      error,
      helperText,
      checked,
      disabled = false,
      indeterminate = false,
      size = "md",
      className = "",
      containerClass = "",
      onChange,
      ...props}) {

    const sizes = {
      sm: "h-4 w-4 rounded",
      md: "h-5 w-5 rounded-md",
      lg: "h-6 w-6 rounded-lg",
    };

  return (
    
    <div className={clsx("flex items-center justify-between", containerClass)}>
        <label
          className={clsx(
            "group flex items-center gap-3",
            disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
          )}
        >
        

        {/* HIDDEN INPUT */}
          <input
            type="checkbox"
            checked={checked}
            disabled={disabled}
            onChange={onChange}
            className="peer sr-only"
            {...props}
          />

          {/* CUSTOM CHECKBOX */}
          <div
            className={clsx(
              "relative flex shrink-0 items-center justify-center border shadow-sm transition-all duration-300",
              sizes[size],

              checked || indeterminate
                ? "border-violet-500 bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 text-white shadow-violet-500/20"
                : "border-zinc-300 bg-zinc-100/70 text-zinc-400 group-hover:border-violet-400 group-hover:bg-white dark:border-white/10 dark:bg-[#172033]/80 dark:text-zinc-500 dark:group-hover:border-violet-400/70 dark:group-hover:bg-[#1E293B]",

              error &&
                "border-red-500 ring-4 ring-red-500/10",

              "peer-focus:border-violet-500 peer-focus:ring-4 peer-focus:ring-violet-500/10",
              "peer-disabled:border-zinc-200 peer-disabled:bg-zinc-100 dark:peer-disabled:border-white/5 dark:peer-disabled:bg-[#111827]",
              className
            )}
          >
            {/* CHECK ICON */}
            {checked && !indeterminate && (
              <Check
                className="text-white drop-shadow-sm"
                size={14}
                strokeWidth={3}
              />
            )}

            {/* INDETERMINATE */}
            {indeterminate && (
              <div className="h-[2px] w-3 rounded bg-white" />
            )}
          </div>

        {
            label &&
            <span className="select-none text-sm font-medium text-zinc-600 transition-colors duration-300 group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200">
                {label}
            </span>    
        }
        
        </label>

        {(helperText || error) && (
          <p
            className={clsx(
              "ml-3 text-xs",
              error ? "text-red-500" : "text-zinc-500 dark:text-zinc-400"
            )}
          >
            {error || helperText}
          </p>
        )}
    </div>
  )
}

export default Checkboxe
