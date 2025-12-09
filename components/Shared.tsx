
import React, { ReactNode, useState } from 'react';
import { Icons } from '../constants';
import { useTranslation } from '../i18n';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  rightAction?: ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack, rightAction }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm h-14 flex items-center px-4 justify-between">
      <div className="flex items-center w-1/4">
        {onBack && (
          <button onClick={onBack} className="p-2 -ml-2 text-slate-500 hover:text-slate-800 transition-colors">
            <Icons.ChevronLeft />
          </button>
        )}
      </div>
      <h1 className="text-lg font-bold text-slate-900 w-2/4 text-center truncate">{title}</h1>
      <div className="w-1/4 flex justify-end">
        {rightAction}
      </div>
    </header>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyle = "px-4 py-3 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]";
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-md shadow-brand-500/20 disabled:bg-gray-300 disabled:shadow-none",
    secondary: "bg-white text-gray-800 border border-gray-200 hover:bg-gray-50 shadow-sm",
    outline: "border-2 border-brand-100 text-brand-600 bg-transparent hover:bg-brand-50",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-500/20"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card: React.FC<{ children: ReactNode; className?: string; onClick?: () => void }> = ({ children, className = '', onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden ${onClick ? 'active:scale-[0.99] transition-transform duration-100 cursor-pointer' : ''} ${className}`}
  >
    {children}
  </div>
);

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const { t } = useTranslation();
  const styles: Record<string, string> = {
    PENDING: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
    IN_PROGRESS: 'bg-blue-50 text-blue-700 border border-blue-200',
    COMPLETED: 'bg-green-50 text-green-700 border border-green-200',
    CANCELLED: 'bg-gray-100 text-gray-600 border border-gray-200',
  };

  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide ${styles[status] || styles.PENDING}`}>
      {t(`status.${status}` as any)}
    </span>
  );
};

export const TypeBadge: React.FC<{ type: string; isSelfService?: boolean }> = ({ type, isSelfService }) => {
    const { t } = useTranslation();
    const isDelivery = type === 'DELIVERY';
    
    if (isSelfService) {
        return (
            <span className="text-[10px] px-2 py-0.5 rounded-md font-bold bg-orange-50 text-orange-700 border border-orange-200 flex items-center gap-1 shadow-sm">
                <span>{isDelivery ? t('type.DELIVERY') : t('type.COLLECTION')}</span>
                <span className="bg-orange-100 px-1 rounded text-orange-800">{t('type.SELF_SERVICE')}</span>
            </span>
        )
    }

    return (
        <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold shadow-sm ${isDelivery ? 'bg-brand-50 text-brand-700 border border-brand-200' : 'bg-purple-50 text-purple-700 border border-purple-200'}`}>
            {isDelivery ? t('type.DELIVERY') : t('type.COLLECTION')}
        </span>
    )
}

export const TabGroup: React.FC<{ tabs: { id: string, label: string }[], activeId: string, onChange: (id: string) => void }> = ({ tabs, activeId, onChange }) => (
    <div className="flex bg-white border-b border-gray-200 overflow-x-auto no-scrollbar">
        {tabs.map(tab => (
            <button
                key={tab.id}
                onClick={() => onChange(tab.id)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                    activeId === tab.id 
                    ? 'border-brand-600 text-brand-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
                {tab.label}
            </button>
        ))}
    </div>
);

export const PhotoGrid: React.FC<{ photos: string[] }> = ({ photos }) => {
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

    return (
        <>
            <div className="grid grid-cols-4 gap-2 mt-2">
                {photos.map((url, index) => (
                    <div 
                        key={index} 
                        className="aspect-square rounded-xl bg-gray-100 overflow-hidden cursor-pointer border border-gray-200 hover:border-brand-300 transition-colors"
                        onClick={() => setSelectedPhoto(url)}
                    >
                        <img src={url} alt={`Photo ${index}`} className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
            
            {/* Modal Zoom */}
            {selectedPhoto && (
                <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedPhoto(null)}>
                    <img src={selectedPhoto} className="max-w-full max-h-full rounded-md shadow-2xl" alt="Zoomed" />
                </div>
            )}
        </>
    )
}
