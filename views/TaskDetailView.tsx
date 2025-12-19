
import React, { useState } from 'react';
import { Order, TaskType, TaskStatus } from '../types';
import { Icons } from '../constants';
import { Header, Button, Card, StatusBadge, TypeBadge } from '../components/Shared';
import { useTranslation } from '../i18n';

interface TaskDetailViewProps {
  order: Order;
  onBack: () => void;
  onAction: () => void;
}

const TaskDetailView: React.FC<TaskDetailViewProps> = ({ order, onBack, onAction }) => {
  const { t, language } = useTranslation();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  
  const isDelivery = order.type === TaskType.DELIVERY;
  const isCompleted = order.status === TaskStatus.COMPLETED;
  const isPending = order.status === TaskStatus.PENDING;

  const handleNavigate = (lat: number, lng: number) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    window.open(url, '_blank');
  };

  const handleStartClick = () => {
      if (isPending) {
          setShowConfirmModal(true);
      } else {
          onAction();
      }
  };

  const confirmStart = () => {
      setShowConfirmModal(false);
      onAction();
  };

  // Reusable Component for Equipment
  const EquipmentList = () => (
      <div className="mb-4 bg-orange-50/50 p-3 rounded-lg border border-orange-100">
          <span className="text-xs text-gray-500 font-bold block mb-2 uppercase tracking-tight">{t('detail.equipSection')}</span>
          <div className="flex flex-wrap gap-2">
              {order.additionalEquipment && order.additionalEquipment.length > 0 ? (
                  order.additionalEquipment.map((item, idx) => (
                      <span key={idx} className="bg-orange-100 text-orange-800 text-[10px] px-2 py-1 rounded font-bold border border-orange-200">
                          {item}
                      </span>
                  ))
              ) : (
                  <span className="text-xs text-gray-400 italic">{t('detail.equipNone')}</span>
              )}
          </div>
      </div>
  );

  const renderDeliveryView = () => (
      <div className="flex flex-col gap-4 p-4 pb-24">
          <Card className="p-4">
               <div className="flex justify-between items-center mb-3">
                   <div className="flex items-center gap-2">
                       <h2 className="text-lg font-bold text-gray-900">{t('detail.title')}</h2>
                       <TypeBadge type={order.type} isSelfService={order.isSelfService} />
                   </div>
                   <StatusBadge status={order.status} />
               </div>
               <div className="space-y-2 text-sm">
                   <div className="flex justify-between border-b border-gray-50 pb-2">
                       <span className="text-gray-500">{t('detail.taskId')}</span>
                       <span className="font-medium font-mono text-gray-900">{order.id}</span>
                   </div>
                   <div className="flex justify-between pt-1">
                       <span className="text-gray-500">{t('detail.bookingId')}</span>
                       <span className="font-medium font-mono text-brand-700">{order.bookingId || '-'}</span>
                   </div>
               </div>
          </Card>

          <Card className="p-4">
               <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                   <div className="w-1 h-4 bg-brand-500 rounded-full"></div>
                   {t('detail.customerSection')}
               </h3>
               
               <div className="flex items-center justify-between mb-4 bg-gray-50 p-3 rounded-xl">
                   <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-brand-600 font-bold shadow-sm">
                           {order.customerName.charAt(0)}
                       </div>
                       <div>
                           <p className="font-bold text-gray-900">{order.customerName}</p>
                           <a href={`tel:${order.customerPhone}`} className="text-xs text-brand-600 flex items-center gap-1 mt-1">
                               <Icons.Phone /> {order.customerPhone}
                           </a>
                       </div>
                   </div>
               </div>

               <div className="mb-4 bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                    <span className="text-xs text-gray-500 block mb-1">{t('detail.bookedModel')}</span>
                    <p className="font-bold text-gray-900 text-sm">{order.bookingModel}</p>
               </div>

               {/* New Additional Equipment Section */}
               <EquipmentList />

               <div className="mb-4">
                   <span className="text-xs text-gray-500 block mb-1">{t('detail.bookingPickupTime')}</span>
                   <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                       <Icons.Clock />
                       {new Date(order.pickupData?.scheduledTime || order.scheduledTime).toLocaleString(language==='zh'?'zh-CN':'en-US', {month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit'})}
                   </div>
               </div>

               <div className="space-y-3 text-sm border-t border-gray-100 pt-3">
                   <div>
                       <span className="text-xs text-gray-500 block mb-1">{t('detail.pickupLoc')}</span>
                       <div className="flex items-start justify-between gap-2">
                            <p className="font-medium text-gray-900 leading-tight">{order.location.address}</p>
                            <button onClick={() => handleNavigate(order.location.lat, order.location.lng)} className="text-blue-600 text-xs font-bold flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-full"><Icons.Navigation /> {t('detail.navigate')}</button>
                       </div>
                   </div>
               </div>
          </Card>

          <Card className="p-4">
              <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2"><div className="w-1 h-4 bg-purple-500 rounded-full"></div>{t('detail.vehicleSection')}</h3>
               {order.vehicle && (
                   <>
                       <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-3 border border-gray-200">
                           <img src={order.vehicle.imageUrl} className="w-full h-full object-cover" alt="Vehicle" />
                       </div>
                       <div className="grid grid-cols-2 gap-4 text-sm">
                           <div><span className="text-xs text-gray-500">{t('detail.plate')}</span><p className="font-bold text-gray-900 text-base">{order.vehicle.licensePlate}</p></div>
                           <div><span className="text-xs text-gray-500">{t('detail.model')}</span><p className="font-medium text-gray-900">{order.vehicle.model}</p></div>
                           <div><span className="text-xs text-gray-500">{t('detail.fuel')}</span><p className="font-bold text-brand-600">{order.vehicle.fuelLevel}/8</p></div>
                           <div><span className="text-xs text-gray-500">{t('detail.mileage')}</span><p className="font-medium text-gray-900">{order.vehicle.mileage} km</p></div>
                       </div>
                   </>
               )}
          </Card>
      </div>
  );

  const renderCollectionView = () => {
      const returnData = order.returnData?.customerReturn;
      // Combine all photos for display
      const allPhotos = returnData ? [
          ...(returnData.photos.vehicle || []),
          ...(returnData.photos.fuel || []),
          ...(returnData.photos.damage || []),
          ...(returnData.photos.etc || []),
          ...(returnData.photos.lights || [])
      ] : [];

      return (
      <div className="flex flex-col gap-4 p-4 pb-24">
          <Card className="p-4">
               <div className="flex justify-between items-center mb-3">
                   <div className="flex items-center gap-2"><h2 className="text-lg font-bold text-gray-900">{t('detail.title')}</h2><TypeBadge type={order.type} isSelfService={order.isSelfService} /></div>
                   <StatusBadge status={order.status} />
               </div>
               <div className="space-y-2 text-sm">
                   <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">{t('detail.taskId')}</span><span className="font-medium font-mono text-gray-900">{order.id}</span></div>
                   <div className="flex justify-between pt-1"><span className="text-gray-500">{t('detail.bookingId')}</span><span className="font-medium font-mono text-brand-700">{order.bookingId || '-'}</span></div>
               </div>
          </Card>

          <Card className="p-4">
               <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2"><div className="w-1 h-4 bg-yellow-500 rounded-full"></div>{t('detail.returnSection')}</h3>
               <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center"><span className="text-gray-500">{t('detail.estReturn')}</span><span className="font-medium text-gray-900">{new Date(order.scheduledTime).toLocaleString(language==='zh'?'zh-CN':'en-US', {month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit'})}</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-500">{t('detail.actReturn')}</span><span className="font-bold text-brand-600">{returnData?.time ? new Date(returnData.time).toLocaleString(language==='zh'?'zh-CN':'en-US', {month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit'}) : '-'}</span></div>
               </div>
          </Card>

          <Card className="p-4">
              <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2"><div className="w-1 h-4 bg-red-500 rounded-full"></div>{t('detail.conditionSection')}</h3>
               {returnData ? (
                   <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm bg-gray-50 p-3 rounded-xl">
                            <div><span className="text-xs text-gray-500">{t('detail.retMileage')}</span><p className="font-bold text-gray-900">{returnData.mileage} km</p></div>
                            <div><span className="text-xs text-gray-500">{t('detail.retFuel')}</span><p className="font-bold text-gray-900">{returnData.fuelLevel}</p></div>
                        </div>
                        
                        {/* Horizontal Scrollable Gallery */}
                        {allPhotos.length > 0 && (
                            <div>
                                <span className="text-xs text-gray-400 mb-2 block">{t('detail.retPhoto')} ({allPhotos.length})</span>
                                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                                    {allPhotos.map((p, i) => (
                                        <img 
                                            key={i} 
                                            src={p} 
                                            onClick={() => setSelectedPhoto(p)}
                                            className="h-24 w-32 object-cover rounded-lg border border-gray-200 shrink-0 cursor-pointer hover:opacity-90 active:scale-95 transition-all" 
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                   </div>
               ) : <p className="text-sm text-gray-400 italic text-center py-4">Waiting for customer return...</p>}
          </Card>
      </div>
      );
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <Header title={t('detail.title')} onBack={onBack} />
      <div className="flex-1 overflow-y-auto no-scrollbar">{isDelivery ? renderDeliveryView() : renderCollectionView()}</div>

      {!isCompleted && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 safe-area-bottom z-10">
            <Button fullWidth onClick={handleStartClick} className="shadow-lg shadow-brand-500/30">
                {isDelivery ? t('detail.startDelivery') : t('detail.startCollection')}
            </Button>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 animate-fadeIn">
              <Card className="w-full max-w-sm p-6 space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">{t('detail.confirmStartTitle')}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{t('detail.confirmStartMsg')}</p>
                  <div className="flex gap-3">
                      <Button variant="secondary" className="flex-1" onClick={() => setShowConfirmModal(false)}>{t('btn.cancel')}</Button>
                      <Button className="flex-1" onClick={confirmStart}>{t('btn.confirm')}</Button>
                  </div>
              </Card>
          </div>
      )}

      {/* Full Screen Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-2" onClick={() => setSelectedPhoto(null)}>
            <img src={selectedPhoto} className="max-w-full max-h-full rounded shadow-2xl" />
        </div>
      )}
    </div>
  );
};

export default TaskDetailView;
