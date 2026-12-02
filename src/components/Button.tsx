import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'calm' | 'indigo' | 'saffron';
type ButtonSize = 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#1F5B45] text-[#FAF9F4] hover:bg-[#12372A] active:bg-[#0D281E] dark:bg-[#2F7D60] dark:hover:bg-[#3A9473] dark:text-[#FAF9F4] shadow-xs',
  indigo:
    'bg-[#12372A] text-[#FAF9F4] hover:bg-[#0D291F] dark:bg-[#8CC9E8] dark:hover:bg-[#A6D7EF] dark:text-[#12372A] shadow-xs',
  saffron:
    'bg-[#E6A84A] text-[#12372A] hover:bg-[#D89738] font-semibold shadow-xs',
  secondary:
    'bg-[#F4E9D5] text-[#26332E] hover:bg-[#EAD9BC] dark:bg-[#1E352D] dark:text-[#ECF3EE] dark:hover:bg-[#27443A]',
  outline:
    'border border-[#D5CEBF] bg-white text-[#26332E] hover:bg-[#F7F3EA] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#ECF3EE] dark:hover:bg-[#1B3129]',
  ghost:
    'bg-transparent text-[#26332E] hover:bg-[#EFE9DC] dark:text-[#D5E3DC] dark:hover:bg-[#1B3129]',
  calm:
    'bg-[#D9EBDD] text-[#12372A] border border-[#B8D8C1] hover:bg-[#CBE3D0] dark:bg-[#1B392E] dark:text-[#D9EBDD] dark:border-[#2D5A49] dark:hover:bg-[#224739]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-4 py-2.5 text-sm',
  lg: 'min-h-[48px] px-5 py-3 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...rest
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
