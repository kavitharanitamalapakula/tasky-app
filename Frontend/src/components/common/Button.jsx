export default function Button({ variant = 'primary', size, className = '', children, ...props }) {
  return (
    <button className={`button button-${variant}${size ? ` button-${size}` : ''} ${className}`} {...props}>
      {children}
    </button>
  )
}