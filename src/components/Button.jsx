import { Link } from 'react-router-dom'

export default function Button({ to, variant = 'primary', className = '', children, ...props }) {
  const baseClasses = 'inline-flex items-center justify-center gap-3 min-h-[46px] px-6 rounded-full font-extrabold text-sm transition-all duration-200'

  const variantClasses = {
    primary: 'bg-accent text-primary-dark border border-accent hover:bg-accent-light hover:-translate-y-px hover:shadow-lg',
    secondary: 'bg-transparent text-primary border border-primary hover:bg-surface hover:-translate-y-px',
    outline: 'bg-white text-primary-dark border-2 border-white hover:bg-accent hover:border-accent hover:text-white transition-all duration-200 font-bold',
    give: 'bg-accent text-primary-dark rounded-lg font-extrabold hover:bg-accent-light w-fit',
  }

  const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
