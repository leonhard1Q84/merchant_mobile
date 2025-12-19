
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

// Reuseable Components within this file for consistency
const PhotoUploadBox = ({ 
    label, 
    photo, 
    onChange,
    required = false,
    small = false
}: { 
    label: string; 
    photo: string | null; 
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    small?: boolean;
}) => (
    <label className={`bg-gray-50 rounded-lg border border-dashed flex flex-col items-center justify-center text-gray-400 active:bg-gray-100 cursor-pointer overflow-hidden relative hover:border-brand-300 transition-colors ${small ? 'w-20 h-20 shrink-0' : 'aspect-square w-full'} ${required && !photo ? 'border-brand-200 bg-brand-50/30' : 'border-gray-300'}`}>
      {photo ? (
          <img src={photo} className="w-full h-full object-cover" alt={label} />
      ) : (
          <>
              <Icons.Camera />
              {!small && <span className="text-[10px] mt-1 font-medium text-center px-1 leading-tight">{label}</span>}
              {small && <span className="text-[9px] mt-0.5 text-center leading-none">Add</span>}
              {required && <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-400 rounded-full"></span>}
          </>
      )}
      <input type="file" accept="image/*" capture="environment" className="hidden" onChange={onChange} />
    </label>
);

const FuelLevelDisplayN8 = ({ level }: { level: number }) => {
    return (
        <div className="flex items-end gap-1 h-8 mt-1">
            <span className="text-xs text-gray-400 font-bold mb-1 mr-1">E</span>
            {[...Array(8)].map((_, i) => (
                <div key={i} className={`w-2.5 rounded-sm transition-all ${i < level ? 'bg-brand-600 h-full' : 'bg-gray-200 h-4'}`} />
            ))}
            <span className="text-xs text-gray-400 font-bold mb-1 ml-1">F</span>
            <span className="ml-2 text-xs font-bold text-brand-600 mb-1">{level}/8</span>
        </div>
    );
}

// ----------------------------------------------------------------------
// DELIVERY FORM (投递) - Unchanged
// ----------------------------------------------------------------------
export const DeliveryForm: React.FC<ActionFormProps> = ({ order, onBack, onComplete }) => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [parkingPhotos, setParkingPhotos] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  
  const [conditionPhotos, setConditionPhotos] = useState<{
      front: string | null; rear: string | null; left: string | null; right: string | null;
      lightFront: string | null; lightRear: string | null;
  }>({ front: null, rear: null, left: null, right: null, lightFront: null, lightRear: null });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => setter(ev.target?.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleAddParkingPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = (ev) => setParkingPhotos(prev => [...prev, ev.target?.result as string]);
        reader.readAsDataURL(e.target.files[0]);
      }
  };

  const handleConditionPhotoUpload = (key: keyof typeof conditionPhotos, e: React.ChangeEvent<HTMLInputElement>) => {
      handlePhotoUpload(e, (val) => setConditionPhotos(prev => ({ ...prev, [key]: val })));
  };

  const handleSubmit = () => {
    if (parkingPhotos.length === 0) return alert(t('form.delivery.step3'));
    if (!conditionPhotos.front || !conditionPhotos.rear || !conditionPhotos.left || !conditionPhotos.right) {
        return alert(t('form.delivery.step2') + ': ' + t('form.delivery.section.exterior') + ' Required');
    }
    setIsSubmitting(true);
    setTimeout(() => {
        setIsSubmitting(false);
        onComplete({ completedAt: new Date().toISOString(), parkingPhotos, notes });
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <Header title={t('form.delivery.title')} onBack={onBack} />
      <div className="flex-1 p-4 overflow-y-auto space-y-4 pb-24 no-scrollbar">
        {/* Vehicle Stats */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-4">
             <div className="flex items-center gap-2 mb-4"><Icons.Clock /><h3 className="text-sm font-bold text-gray-900">{t('form.delivery.currentStatus')}</h3></div>
             <div className="flex gap-4">
                 <div className="flex-1 bg-gray-50 rounded-xl p-3 flex flex-col justify-between">
                     <span className="text-xs text-gray-500 font-medium">Mileage (km)</span>
                     <span className="text-xl font-extrabold text-slate-800 mt-2">{(order.vehicle?.mileage || 12450).toLocaleString()}</span>
                 </div>
                 <div className="flex-1 bg-gray-50 rounded-xl p-3 flex flex-col justify-between">
                     <span className="text-xs text-gray-500 font-medium">{t('form.fuelLevelLabel')}</span>
                     <FuelLevelDisplayN8 level={order.vehicle?.fuelLevel || 8} />
                 </div>
             </div>
        </div>

        {/* Step 1 */}
        <Card className="p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center"><span className="w-1 h-4 bg-brand-600 rounded mr-2"></span>{t('form.delivery.step1')}</h3>
            <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 flex justify-between items-center mb-2">
                <span className="font-semibold text-base text-slate-900 leading-snug">{order.location.address}</span>
                <span className="text-brand-600 text-xs font-bold px-2 py-1 bg-brand-50 rounded-full flex items-center gap-1 shrink-0 ml-2"><Icons.CheckCircle />{t('form.delivery.calibrated')}</span>
            </div>
            <div className="px-1">
                <p className="text-xs text-gray-500 mb-1">{t('form.location.reserved')} <span className="text-gray-800 font-medium">{order.pickupData?.location.address || order.location.address}</span></p>
            </div>
        </Card>

        {/* Step 2 */}
        <Card className="p-4">
             <h3 className="font-bold text-gray-900 mb-3 flex items-center"><span className="w-1 h-4 bg-brand-600 rounded mr-2"></span>{t('form.delivery.step2')}</h3>
            <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1"><Icons.Car /> {t('form.delivery.section.exterior')}</h4>
                    <button className="text-brand-600 text-xs flex items-center gap-1 font-medium hover:text-brand-700 transition-colors"><Icons.HelpCircle /> {t('form.photoGuide')}</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <PhotoUploadBox label={t('form.delivery.photo.front')} photo={conditionPhotos.front} onChange={(e) => handleConditionPhotoUpload('front', e)} />
                    <PhotoUploadBox label={t('form.delivery.photo.rear')} photo={conditionPhotos.rear} onChange={(e) => handleConditionPhotoUpload('rear', e)} />
                    <PhotoUploadBox label={t('form.delivery.photo.left')} photo={conditionPhotos.left} onChange={(e) => handleConditionPhotoUpload('left', e)} />
                    <PhotoUploadBox label={t('form.delivery.photo.right')} photo={conditionPhotos.right} onChange={(e) => handleConditionPhotoUpload('right', e)} />
                </div>
            </div>
            <div>
                <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1"><Icons.AlertCircle /> {t('form.delivery.section.lights')}</h4>
                    <button className="text-brand-600 text-xs flex items-center gap-1 font-medium hover:text-brand-700 transition-colors"><Icons.HelpCircle /> {t('form.photoGuide')}</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <PhotoUploadBox label={t('form.delivery.photo.lightFront')} photo={conditionPhotos.lightFront} onChange={(e) => handleConditionPhotoUpload('lightFront', e)} />
                    <PhotoUploadBox label={t('form.delivery.photo.lightRear')} photo={conditionPhotos.lightRear} onChange={(e) => handleConditionPhotoUpload('lightRear', e)} />
                </div>
            </div>
        </Card>

        {/* Step 3 */}
        <Card className="p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center"><span className="w-1 h-4 bg-brand-600 rounded mr-2"></span>{t('form.delivery.step3')}</h3>
            <div className="grid grid-cols-3 gap-2">
                {parkingPhotos.map((p, i) => (
                    <div key={i} className="aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200"><img src={p} className="w-full h-full object-cover" /></div>
                ))}
                <label className="aspect-square bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 active:bg-gray-100 cursor-pointer hover:border-brand-300 transition-colors">
                    <Icons.Camera />
                    <span className="text-[10px] mt-1 font-bold text-center px-1">{t('form.addParkingPhoto')}</span>
                    <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleAddParkingPhoto} />
                </label>
            </div>
        </Card>

        {/* Step 4 */}
        <Card className="p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center"><span className="w-1 h-4 bg-brand-600 rounded mr-2"></span>{t('form.delivery.step4')}</h3>
            <textarea className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-gray-50" rows={3} placeholder={t('form.delivery.notesPlaceholder')} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </Card>
      </div>
      <div className="p-4 bg-white border-t border-gray-200 shadow-soft safe-area-bottom z-10">
          <Button fullWidth onClick={handleSubmit} disabled={isSubmitting || parkingPhotos.length === 0}>{isSubmitting ? t('btn.submitting') : t('form.delivery.submit')}</Button>
      </div>
    </div>
  );
};


// ----------------------------------------------------------------------
// COLLECTION FORM (收车) - REFACTORED STRICTLY
// ----------------------------------------------------------------------
export const CollectionForm: React.FC<ActionFormProps> = ({ order, onBack, onComplete }) => {
    const { t } = useTranslation();
    const [viewingPhoto, setViewingPhoto] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    type CheckItemKey = 'left45' | 'right45' | 'front45' | 'rear45' | 'lightFront' | 'lightRear';

    const [photos, setPhotos] = useState<Record<CheckItemKey, string | null>>({ 
        left45: null, right45: null, front45: null, rear45: null, 
        lightFront: null, lightRear: null
    });

    const [consistency, setConsistency] = useState<Record<CheckItemKey, boolean>>({
        left45: true, right45: true, front45: true, rear45: true,
        lightFront: true, lightRear: true
    });

    const [exceptionDesc, setExceptionDesc] = useState('');
    
    // Damage Report (Separate)
    const [damageDesc, setDamageDesc] = useState('');
    const [damagePhotos, setDamagePhotos] = useState<string[]>([]);
    
    // Prep
    const [prepPhoto, setPrepPhoto] = useState<string | null>(null);
    const [isReadyForRent, setIsReadyForRent] = useState(true);

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (ev) => setter(ev.target?.result as string);
            reader.readAsDataURL(e.target.files[0]);
        }
    };
    
    const handleMainPhotoUpload = (key: CheckItemKey, e: React.ChangeEvent<HTMLInputElement>) => {
        handlePhotoUpload(e, (val) => setPhotos(prev => ({ ...prev, [key]: val })));
    };
    
    const handleDamagePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        handlePhotoUpload(e, (val) => setDamagePhotos(prev => [...prev, val]));
    };

    const handlePrepPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        handlePhotoUpload(e, (val) => setPrepPhoto(val));
    };

    const handleSubmit = () => {
        // Validate Mandatory Photos: All 6 main photos required
        const missingPhotos = (Object.keys(photos) as CheckItemKey[]).filter(k => !photos[k]);
        if (missingPhotos.length > 0) {
            return alert("All Vehicle and Light verification photos are required.");
        }

        if (!prepPhoto) {
            return alert("Preparation photo is required.");
        }

        // If inconsistent, check if Exception Description or Damage Report is filled
        const hasInconsistency = Object.values(consistency).some(v => !v);
        if (hasInconsistency && !exceptionDesc && !damageDesc && damagePhotos.length === 0) {
            return alert("You marked items as inconsistent. Please describe the exception or report damage.");
        }

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            onComplete({ 
                photos,
                consistency,
                exceptionDesc,
                damageReport: { description: damageDesc, photos: damagePhotos },
                prepPhoto,
                isReadyForRent
            });
        }, 1500);
    };

    // Helper to get mocked customer photo (in real app, map from order data)
    const getCustomerPhoto = (key: CheckItemKey): string | null => {
        const dummyPhotos = order.returnData?.customerReturn?.photos?.vehicle || [];
        // Just mocking consistent mapping for demo
        const map: Record<CheckItemKey, number> = { left45: 0, right45: 1, front45: 2, rear45: 3, lightFront: 4, lightRear: 5 };
        return dummyPhotos[map[key]] || null;
    };

    const CheckItemRow = ({ itemKey, label }: { itemKey: CheckItemKey, label: string }) => {
        const custPhoto = getCustomerPhoto(itemKey);
        const isConsistent = consistency[itemKey];

        return (
            <div className="mb-4 last:mb-0">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-gray-800">{label}</span>
                </div>
                <div className="flex gap-2">
                    {/* Customer Photo */}
                    <div className="w-24 shrink-0 flex flex-col gap-1">
                        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200 relative">
                             {custPhoto ? (
                                <img src={custPhoto} onClick={() => setViewingPhoto(custPhoto)} className="w-full h-full object-cover cursor-pointer" />
                             ) : (
                                <div className="flex items-center justify-center h-full text-[9px] text-gray-400 text-center p-1">No Image</div>
                             )}
                        </div>
                        <span className="text-[9px] text-center text-gray-500">{t('form.collection.col.customer')}</span>
                    </div>

                    {/* Verification Photo */}
                    <div className="w-24 shrink-0 flex flex-col gap-1">
                        <PhotoUploadBox 
                            label={t('form.collection.addDamagePhoto')} 
                            photo={photos[itemKey]} 
                            onChange={(e) => handleMainPhotoUpload(itemKey, e)} 
                            required 
                        />
                        <span className="text-[9px] text-center text-gray-500">{t('form.collection.col.verify')}</span>
                    </div>

                    {/* Consistency Toggle */}
                    <div className="flex-1 flex flex-col justify-center gap-2 pl-2">
                        <label className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-all ${isConsistent ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100 opacity-60'}`}>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isConsistent ? 'border-green-600' : 'border-gray-300'}`}>
                                {isConsistent && <div className="w-2 h-2 rounded-full bg-green-600"></div>}
                            </div>
                            <span className={`text-xs font-bold ${isConsistent ? 'text-green-700' : 'text-gray-500'}`}>{t('form.collection.consistent')}</span>
                            <input type="radio" className="hidden" checked={isConsistent} onChange={() => setConsistency(p => ({ ...p, [itemKey]: true }))} />
                        </label>

                        <label className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-all ${!isConsistent ? 'bg-red-50 border-red-200' : 'bg-white border-gray-100 opacity-60'}`}>
                             <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${!isConsistent ? 'border-red-600' : 'border-gray-300'}`}>
                                {!isConsistent && <div className="w-2 h-2 rounded-full bg-red-600"></div>}
                            </div>
                            <span className={`text-xs font-bold ${!isConsistent ? 'text-red-700' : 'text-gray-500'}`}>{t('form.collection.inconsistent')}</span>
                            <input type="radio" className="hidden" checked={!isConsistent} onChange={() => setConsistency(p => ({ ...p, [itemKey]: false }))} />
                        </label>
                    </div>
                </div>
            </div>
        );
    }

    return (
      <div className="flex flex-col h-full bg-slate-50">
        <Header title={t('form.collection.title')} onBack={onBack} />
        <div className="flex-1 p-4 overflow-y-auto space-y-6 pb-20 no-scrollbar">
            
            {/* Step 1: Vehicle Check */}
            <Card className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs mr-2 font-bold shadow-sm">1</span>
                    {t('form.collection.step1Title')}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{t('form.collection.step1Guide')}</p>

                {/* Section: Vehicle Body */}
                <div className="mb-4">
                     <h4 className="text-sm font-bold text-gray-900 mb-3">{t('form.collection.section.body')}</h4>
                     <CheckItemRow itemKey="left45" label={t('form.collection.label.left45')} />
                     <CheckItemRow itemKey="right45" label={t('form.collection.label.right45')} />
                     <CheckItemRow itemKey="front45" label={t('form.collection.label.front45')} />
                     <CheckItemRow itemKey="rear45" label={t('form.collection.label.rear45')} />
                </div>

                 {/* Section: Lights */}
                 <div className="mb-4 border-t border-gray-100 pt-4">
                     <h4 className="text-sm font-bold text-gray-900 mb-3">{t('form.collection.section.lights')}</h4>
                     <CheckItemRow itemKey="lightFront" label={t('form.collection.label.lightFront')} />
                     <CheckItemRow itemKey="lightRear" label={t('form.collection.label.lightRear')} />
                </div>

                {/* Exception Description */}
                <div className="mt-4 bg-orange-50 p-3 rounded-lg border border-orange-100">
                     <textarea 
                        className="w-full bg-transparent border-none text-sm focus:ring-0 p-0 text-gray-800 placeholder-orange-300" 
                        rows={2} 
                        placeholder={t('form.collection.exceptionPlaceholder')}
                        value={exceptionDesc} 
                        onChange={(e) => setExceptionDesc(e.target.value)} 
                    />
                </div>
            </Card>
            
            {/* Damage Report (Separate Card) */}
            <Card className="p-4">
                 <h4 className="text-sm font-bold text-gray-900 mb-3">{t('form.collection.damageSection')}</h4>
                 
                 {/* Customer Damage Photos (ReadOnly) */}
                 <div className="mb-3">
                     <span className="text-xs text-gray-500 block mb-1">{t('form.collection.col.customer')}</span>
                     {order.returnData?.customerReturn?.photos?.damage && order.returnData.customerReturn.photos.damage.length > 0 ? (
                         <div className="flex gap-2 overflow-x-auto no-scrollbar">
                             {order.returnData.customerReturn.photos.damage.map((src, i) => (
                                 <img key={i} src={src} onClick={() => setViewingPhoto(src)} className="w-16 h-16 rounded object-cover cursor-pointer border border-gray-200" />
                             ))}
                         </div>
                     ) : <span className="text-xs text-gray-400 italic">{t('form.collection.noCustomerDamage')}</span>}
                 </div>

                 <div className="mb-3">
                    <span className="text-xs text-gray-500 block mb-1">{t('form.collection.damageLabel')}</span>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {damagePhotos.map((p, i) => (
                            <div key={i} className="relative w-20 h-20 shrink-0">
                                <img src={p} className="w-full h-full rounded-lg border border-gray-200 object-cover" />
                                <button onClick={() => setDamagePhotos(prev => prev.filter((_, idx) => idx !== i))} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">✕</button>
                            </div>
                        ))}
                        <PhotoUploadBox 
                            label={t('form.collection.addDamagePhoto')} 
                            photo={null} 
                            onChange={handleDamagePhotoUpload} 
                            small
                        />
                    </div>
                 </div>

                 <textarea 
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none bg-gray-50" 
                    rows={2} 
                    placeholder={t('form.collection.damagePlaceholder')} 
                    value={damageDesc} 
                    onChange={(e) => setDamageDesc(e.target.value)} 
                />
            </Card>

            {/* Step 2: Preparation */}
            <Card className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs mr-2 font-bold shadow-sm">2</span>
                    {t('form.collection.step2Title')}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{t('form.collection.prepGuide')}</p>
                <div className="flex gap-4">
                    <PhotoUploadBox 
                        label={t('form.collection.uploadPrep')} 
                        photo={prepPhoto} 
                        onChange={handlePrepPhotoUpload} 
                    />
                </div>
            </Card>

            {/* Step 3: Conclusion */}
            <Card className="p-4">
                 <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs mr-2 font-bold shadow-sm">3</span>
                    {t('form.collection.step3Title')}
                </h3>
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-sm font-bold text-gray-900 flex-1 mr-4">{t('form.collection.readyQuestion')}</span>
                  <div className="flex bg-gray-200 rounded-lg p-1 shrink-0">
                      <button onClick={() => setIsReadyForRent(true)} className={`px-4 py-2 text-sm rounded-md font-bold transition-all ${isReadyForRent ? 'bg-white shadow text-green-700' : 'text-gray-500'}`}>{t('detail.ready.yes')}</button>
                       <button onClick={() => setIsReadyForRent(false)} className={`px-4 py-2 text-sm rounded-md font-bold transition-all ${!isReadyForRent ? 'bg-white shadow text-red-700' : 'text-gray-500'}`}>{t('detail.ready.no')}</button>
                  </div>
              </div>
            </Card>
        </div>
        <div className="p-4 bg-white border-t border-gray-200 safe-area-bottom shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <Button fullWidth onClick={handleSubmit} disabled={isSubmitting}>{isSubmitting ? t('btn.submitting') : t('form.collection.submit')}</Button>
        </div>
        {viewingPhoto && <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setViewingPhoto(null)}><img src={viewingPhoto} className="max-w-full max-h-full rounded shadow-2xl" /></div>}
      </div>
    );
};
