export function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  type = 'button'
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'success' | 'purple' | 'ghost';
  disabled?: boolean;
  type?: 'button' | 'submit';
}) {
  const variants = {
    primary: 'bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:shadow-yellow-500/50',
    success: 'bg-gradient-to-r from-green-500 to-emerald-600 hover:shadow-green-500/50',
    purple: 'bg-gradient-to-r from-purple-500 to-purple-700 hover:shadow-purple-500/50',
    ghost: 'bg-transparent text-gray-400 hover:text-white'
  };

  const baseClass = variant === 'ghost'
    ? 'text-sm transition-colors'
    : 'py-4 px-8 text-xl font-bold text-white rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full ${baseClass} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </button>
  );
}
