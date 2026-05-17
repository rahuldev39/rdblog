function Button({children, 
    varient, 
    size,
    className = '',
    disabled = false,
    type = "button",
    onClick
}) {
    const varients = {
        primary : 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 text-white shadow-xl shadow-violet-500/20 transition-all duration-300 hover:-translate-y-[2px] hover:shadow-violet-500/40',
        secondary : 'border border-zinc-200 bg-white text-zinc-700 transition-all duration-300 hover:-translate-y-[2px] hover:bg-zinc-100 dark:border-white/10 dark:bg-[#172033]/80 dark:text-zinc-200 dark:hover:bg-[#1E293B]'
    }
    const sizes = {
        sm: 'rounded-md  text-xs py-2 px-3',
        md: 'rounded-lg  text-sm py-3 px-4',
        lg: 'rounded-2xl  text-sm py-4 px-5'
    }
  return (
    <button type={type} onClick={onClick} className={`${varients[varient]} ${sizes[size]}  group flex items-center justify-center gap-2  font-semibold ${className} ${disabled ? 'opacity-50 cursor-not-allowed ' : ''}`} disabled={disabled} >
        {children}
    </button>
  )
}

export default Button
