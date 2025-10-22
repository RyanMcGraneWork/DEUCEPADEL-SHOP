import clsx from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'sale' | 'new' | 'bestseller' | 'featured';
  className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variantStyles = {
    default: 'bg-gray-800 text-white',
    sale: 'bg-black/70 backdrop-blur-sm text-white border border-gray-600/30',
    new: 'bg-black text-white',
    bestseller: 'bg-black text-white',
    featured: 'bg-black text-white',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
