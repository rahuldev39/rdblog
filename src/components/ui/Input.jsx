import { forwardRef } from "react"

const Input = forwardRef(
    ({lable, 
  type = "text",
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  disabled = false,
  fullWidth = true,
  error,
  required = false,
  onRightIconClick,
  containerClass="",
  size= 'md',
  ...props },ref) => {
    
    const sizes = {
      sm : 'h-8',
      md: 'h-11',
      lg: 'h-13'
    }
    const errorId = error ? `${props.name || props.id || "input"}-error` : undefined;

  return (
    <div className={`${fullWidth ? "w-full" : "w-auto"} ${containerClass}`}>
       {
        lable &&
          <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {lable}
          </label>
       }
        

        <div className="group relative">
            {LeftIcon && (
              <LeftIcon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 transition-colors duration-300 group-focus-within:text-violet-500 dark:text-zinc-500 dark:group-focus-within:text-violet-400" />
            )}
            <input
                ref={ref}
                type={type}
                {...props}
                required = {required}
                disabled={disabled}
                aria-invalid={error ? "true" : "false"}
                aria-describedby={errorId}
                className={`${ LeftIcon ? 'pl-11' : 'pl-4'} ${RightIcon ? 'pr-11' : 'pr-4'} ${sizes[size]}  w-full rounded-2xl border bg-zinc-100/70 text-sm text-zinc-800 outline-none transition-all duration-300 placeholder:text-zinc-400 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#172033]/80 dark:text-white dark:placeholder:text-zinc-500 ${
                  error
                    ? "border-red-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10 dark:border-red-500/60 dark:focus:bg-[#1E293B]"
                    : "border-zinc-200 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:focus:bg-[#1E293B]"
                }`}
            />
            {
              RightIcon && 
              <button type='button' disabled={disabled} onClick={onRightIconClick} className='absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors duration-300 hover:text-zinc-700 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:text-zinc-500 dark:hover:text-zinc-200'>
                  <RightIcon className="h-4 w-4" />
              </button>
            }
            
        </div>
        {error && (
          <p id={errorId} className="mt-2 text-xs font-medium text-red-500 dark:text-red-400">
            {error}
          </p>
        )}
    </div>
  )
}
)  

export default Input
