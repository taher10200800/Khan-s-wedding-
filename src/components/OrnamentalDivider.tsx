import React from 'react';
import {
  CalendarHeart,
  Clock,
  Heart,
  Mail,
  MapPin,
  Shirt,
  Sparkles,
} from 'lucide-react';

export type DividerMotif =
  | 'heart'
  | 'clock'
  | 'pin'
  | 'attire'
  | 'sparkles'
  | 'mail'
  | 'calendar';

interface OrnamentalDividerProps {
  motif?: DividerMotif;
  className?: string;
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  motif = 'heart',
  className = '',
}) => {
  const renderIcon = () => {
    const iconProps = { className: 'w-3.5 h-3.5 text-[#5A4C41]', strokeWidth: 1.6 };
    switch (motif) {
      case 'clock':
        return <Clock {...iconProps} />;
      case 'pin':
        return <MapPin {...iconProps} />;
      case 'attire':
        return <Shirt {...iconProps} />;
      case 'sparkles':
        return <Sparkles {...iconProps} />;
      case 'mail':
        return <Mail {...iconProps} />;
      case 'calendar':
        return <CalendarHeart {...iconProps} />;
      case 'heart':
      default:
        return <Heart className="w-3 h-3 text-[#463B32] fill-[#463B32]" />;
    }
  };

  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-[230px] mx-auto my-2.5 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#7A6857]/55 to-[#7A6857]/75" />
      <span className="flex items-center justify-center w-6 h-6 rounded-full border border-[#8E7A65]/40 bg-[#F7ECE4]/80 shadow-xs">
        {renderIcon()}
      </span>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#7A6857]/55 to-[#7A6857]/75" />
    </div>
  );
};
