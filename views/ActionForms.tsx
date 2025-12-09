
import React, { useState } from 'react';
import { Order, CollectionResult, InspectionItem, InspectionData } from '../types';
import { Header, Button, Card, PhotoGrid } from '../components/Shared';
import { Icons } from '../constants';
import { useTranslation } from '../i18n';

interface ActionFormProps {
  order: Order;
  onBack: () => void;
  onComplete: (data?: any) => void;
}

// ----------------------------------------------------------------------
// DELIVERY FORM (投递)
// ----------------------------------------------------------------------
export const DeliveryForm: React.FC<ActionFormProps> = ({ order, onBack, onComplete }) => {
  const { t } = useTranslation();
  const [photo, setPhoto] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPhoto(ev.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (!photo) return alert(t('form.delivery.step2'));
    setIsSubmitting(true);
    setTimeout(() => {
        setIsSubmitting(false);
        onComplete();
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <Header title={t('form.delivery.title')} onBack={onBack} />
      
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        <Card className="p-4">
             <h3 className="text-sm font-bold text-gray-900 mb-2">{t('form.delivery.currentStatus')}</h3>
             <div className="flex justify-between items-center text-sm">
                 <div className="bg-gray-50 px-3 py-2 rounded">
                     <span className="text-gray-500 mr-2">Mileage</span>
                     <span className="font-bold">{order.vehicle?.mileage || 12000} km</span>
                 </div>
                 <div className="bg-gray-50 px-3 py-2 rounded">
                     <span className="text-gray-500 mr-2">Fuel</span>
                     <span className="font-bold">{order.vehicle?.fuelLevel}%</span>
                 </div>
             </div>
        </Card>

        <Card className="p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                <span className="w-1 h-4 bg-brand-600 rounded mr-2"></span>
                {t('form.delivery.step1')}
            </h3>
            <div className="bg-brand-50 border border-brand-100 rounded p-3 flex justify-between items-center text-sm text-gray-700">
                <span className="font-medium">{order.location.address}</span>
                <span className="text-brand-700 text-xs font-bold bg-white px-2 py-1 rounded border border-brand-200">{t('form.delivery.calibrated')}</span>
            </div>
        </Card>

        <Card className="p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                <span className="w-1 h-4 bg-brand-600 rounded mr-2"></span>
                {t('form.delivery.step2')}
            </h3>
            <div className="grid grid-cols-2 gap-3">
                 <label className="aspect-[4/3] bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 active:bg-gray-100 cursor-pointer overflow-hidden relative hover:border-brand-300 transition-colors">
                    {photo ? (
                        <img src={photo} className="w-full h-full object-cover" alt="Parking" />
                    ) : (
                        <>
                            <Icons.Camera />
                            <span className="text-xs mt-2 font-medium">{t('form.delivery.takePhoto')}</span>
                        </>
                    )}
                    <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhotoUpload} />
                 </label>
            </div>
        </Card>

        <Card className="p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                <span className="w-1 h-4 bg-brand-600 rounded mr-2"></span>
                {t('form.delivery.step3')}
            </h3>
            <textarea
                className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-gray-50"
                rows={3}
                placeholder={t('form.delivery.notesPlaceholder')}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
            />
        </Card>
      </div>

      <div className="p-4 bg-white border-t border-gray-200 shadow-soft">
          <Button fullWidth onClick={handleSubmit} disabled={isSubmitting || !photo}>
              {isSubmitting ? t('btn.submitting') : t('form.delivery.submit')}
          </Button>
      </div>
    </div>
  );
};


// ----------------------------------------------------------------------
// COLLECTION FORM (收车)
// ----------------------------------------------------------------------
export const CollectionForm: React.FC<ActionFormProps> = ({ order, onBack, onComplete }) => {
    const { t } = useTranslation();
    const [viewingPhoto, setViewingPhoto] = useState<string | null>(null);
    
    // Step 1: Verification State
    const [inspectionItems, setInspectionItems] = useState<{ [key: string]: InspectionItem }>({
        vehicle: { label: 'item.vehicle', isConsistent: true },
        fuel: { label: 'item.fuel', isConsistent: true },
        etc: { label: 'item.etc', isConsistent: true },
        lights: { label: 'item.lights', isConsistent: true },
        damage: { label: 'item.damage', isConsistent: true },
    });

    // Step 2: Preparation State
    const [prepPhotos, setPrepPhotos] = useState<string[]>([]);

    // Step 3: Conclusion
    const [isReadyForRent, setIsReadyForRent] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Helper to map item key to customer photo
    const getCustomerPhoto = (key: string): string => {
        const photos = order.returnData?.customerReturn?.photos;
        
        let photoUrl: string | undefined;
        if (photos) {
             switch(key) {
                case 'vehicle': photoUrl = photos.vehicle?.[0]; break;
                case 'fuel': photoUrl = photos.fuel?.[0]; break;
                case 'etc': photoUrl = photos.etc?.[0]; break;
                case 'lights': photoUrl = photos.lights?.[0]; break;
                case 'damage': photoUrl = photos.damage?.[0]; break;
            }
        }
        
        // If no photo found, return a placeholder to satisfy requirements
        return photoUrl || 'https://picsum.photos/200/200?blur=5&text=No+Photo';
    }

    // Helper to update item
    const updateItem = (key: string, updates: Partial<InspectionItem>) => {
        setInspectionItems(prev => ({
            ...prev,
            [key]: { ...prev[key], ...updates }
        }));
    };

    const handlePhotoUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (ev) => updateItem(key, { photo: ev.target?.result as string });
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    const handlePrepPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (ev) => setPrepPhotos(prev => [...prev, ev.target?.result as string]);
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    const handleSubmit = () => {
        // Validation: If inconsistent, must have photo and note
        for (const key in inspectionItems) {
            const item = inspectionItems[key];
            if (!item.isConsistent && (!item.photo || !item.note)) {
                return alert(`${t(item.label as any)}: ${t('form.collection.inconsistent')} items require photo and note.`);
            }
        }
        if (prepPhotos.length === 0) {
            return alert("Please upload at least one preparation photo.");
        }

        setIsSubmitting(true);
        const result: CollectionResult = {
            inspection: inspectionItems as any,
            isReadyForRent,
            preparationPhotos: prepPhotos,
            completedAt: new Date().toISOString().replace('T', ' ').split('.')[0],
            conditionStatus: isReadyForRent ? '正常可用' : '需维修'
        };

        setTimeout(() => {
            setIsSubmitting(false);
            onComplete(result);
        }, 1500);
    };

    return (
      <div className="flex flex-col h-full bg-slate-50">
        <Header title={t('form.collection.title')} onBack={onBack} />
        
        <div className="flex-1 p-4 overflow-y-auto space-y-6 pb-20">
            
            {/* Step 1: Verification */}
            <Card className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs mr-2 font-bold shadow-sm">1</span>
                    {t('form.collection.step1')}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{t('form.collection.guide')}</p>

                <div className="space-y-4">
                    {(Object.entries(inspectionItems) as [string, InspectionItem][]).map(([key, item]) => {
                        const customerPhoto = getCustomerPhoto(key);

                        return (
                        <div key={key} className="border-b border-gray-100 pb-4 last:border-0">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-gray-800 mb-1">{t(item.label as any)}</span>
                                    {/* Customer Photo Thumbnail */}
                                    <div 
                                        className="relative group cursor-pointer"
                                        onClick={() => setViewingPhoto(customerPhoto)}
                                    >
                                        <div className="flex items-center gap-1 text-xs text-brand-600 bg-brand-50 px-2 py-1 rounded-full w-fit mb-1 border border-brand-100">
                                            <Icons.Camera /> {t('form.collection.viewCustomerPhoto')}
                                        </div>
                                        <img 
                                            src={customerPhoto} 
                                            className="w-20 h-20 rounded-lg object-cover border border-gray-200 shadow-sm"
                                            alt="Customer Ref"
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 mt-6">
                                    {/* Single Selection Box Style using Custom Radio UI */}
                                    <div className="flex flex-col gap-2">
                                        <label className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-all ${item.isConsistent ? 'bg-green-50 border-green-200 text-green-700 shadow-sm' : 'bg-white border-gray-100 text-gray-600'}`}>
                                            <input 
                                                type="radio" 
                                                name={`check-${key}`}
                                                checked={item.isConsistent} 
                                                onChange={() => updateItem(key, { isConsistent: true })}
                                                className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300"
                                            />
                                            <span className="text-xs font-bold">{t('form.collection.consistent')}</span>
                                        </label>
                                        
                                        <label className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-all ${!item.isConsistent ? 'bg-red-50 border-red-200 text-red-700 shadow-sm' : 'bg-white border-gray-100 text-gray-600'}`}>
                                            <input 
                                                type="radio" 
                                                name={`check-${key}`}
                                                checked={!item.isConsistent} 
                                                onChange={() => updateItem(key, { isConsistent: false })}
                                                className="w-4 h-4 text-red-600 focus:ring-red-500 border-gray-300"
                                            />
                                            <span className="text-xs font-bold">{t('form.collection.inconsistent')}</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            {!item.isConsistent && (
                                <div className="bg-red-50 p-3 rounded-lg space-y-2 animate-fadeIn mt-2 border border-red-100">
                                    <div className="flex items-center gap-2">
                                        <label className="w-16 h-16 bg-white border border-red-200 rounded flex items-center justify-center text-red-300 cursor-pointer overflow-hidden shrink-0">
                                            {item.photo ? <img src={item.photo} className="w-full h-full object-cover" /> : <Icons.Camera />}
                                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handlePhotoUpload(key, e)} />
                                        </label>
                                        <textarea 
                                            placeholder={t('form.collection.notePlaceholder')}
                                            className="flex-1 h-16 p-2 text-xs border border-red-200 rounded focus:outline-none bg-white"
                                            value={item.note || ''}
                                            onChange={(e) => updateItem(key, { note: e.target.value })}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                        )
                    })}
                </div>
            </Card>

            {/* Step 2: Preparation */}
            <Card className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs mr-2 font-bold shadow-sm">2</span>
                    {t('form.collection.step2')}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{t('form.collection.prepGuide')}</p>
                
                <div className="flex flex-wrap gap-2">
                    {prepPhotos.map((src, idx) => (
                        <div key={idx} className="w-20 h-20 rounded-lg bg-gray-100 overflow-hidden border border-gray-200 relative">
                            <img src={src} className="w-full h-full object-cover" />
                        </div>
                    ))}
                    <label className="w-20 h-20 rounded-lg bg-gray-50 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 cursor-pointer active:bg-gray-100 hover:border-brand-300 transition-colors">
                        <Icons.Camera />
                        <span className="text-[10px] mt-1 text-center leading-tight">{t('form.collection.uploadPrep')}</span>
                        <input type="file" className="hidden" accept="image/*" onChange={handlePrepPhotoUpload} />
                    </label>
                </div>
            </Card>

            {/* Step 3: Conclusion */}
            <Card className="p-4">
                 <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs mr-2 font-bold shadow-sm">3</span>
                    {t('form.collection.step3')}
                </h3>
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-sm font-bold text-gray-900">{t('form.collection.readyQuestion')}</span>
                  <div className="flex bg-gray-200 rounded-lg p-1">
                      <button 
                        onClick={() => setIsReadyForRent(true)}
                        className={`px-4 py-2 text-sm rounded-md font-bold transition-all ${isReadyForRent ? 'bg-white shadow text-green-700' : 'text-gray-500'}`}
                      >
                          {t('detail.ready.yes')}
                      </button>
                       <button 
                        onClick={() => setIsReadyForRent(false)}
                        className={`px-4 py-2 text-sm rounded-md font-bold transition-all ${!isReadyForRent ? 'bg-white shadow text-red-700' : 'text-gray-500'}`}
                      >
                          {t('detail.ready.no')}
                      </button>
                  </div>
              </div>
            </Card>
        </div>
  
        <div className="p-4 bg-white border-t border-gray-200 shadow-soft safe-area-bottom">
            <Button fullWidth onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? t('btn.submitting') : t('form.collection.submit')}
            </Button>
        </div>

        {/* Full screen photo view */}
        {viewingPhoto && (
            <div 
                className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 animate-fadeIn"
                onClick={() => setViewingPhoto(null)}
            >
                <img src={viewingPhoto} className="max-w-full max-h-full rounded-md shadow-2xl" alt="Zoom" />
            </div>
        )}
      </div>
    );
  };
