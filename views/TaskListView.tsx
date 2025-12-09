
import React, { useState, useMemo } from 'react';
import { Order, TaskStatus, TaskType } from '../types';
import { Icons } from '../constants';
import { Card, StatusBadge, TypeBadge } from '../components/Shared';
import { useTranslation } from '../i18n';

interface TaskListViewProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
}

type FilterTab = 'ALL' | 'DELIVERY' | 'COLLECTION';

const TaskListView: React.FC<TaskListViewProps> = ({ orders, onSelectOrder }) => {
  const { t, language, setLanguage } = useTranslation();
  const [filterType, setFilterType] = useState<FilterTab>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      // 1. Filter Logic
      let matchesType = true;
      if (filterType === 'DELIVERY') matchesType = order.type === TaskType.DELIVERY;
      else if (filterType === 'COLLECTION') matchesType = order.type === TaskType.COLLECTION;

      const matchesSearch = 
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
        order.location.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.vehicle?.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
        false;
      
      return matchesType && matchesSearch;
    }).sort((a, b) => {
        // Sorting Logic: 
        // 1. Uncompleted (Pending/InProgress) FIRST, Completed LAST
        // 2. For Uncompleted: Descending Creation Time (using scheduledTime as proxy here)
        
        const isCompletedA = a.status === TaskStatus.COMPLETED || a.status === TaskStatus.CANCELLED;
        const isCompletedB = b.status === TaskStatus.COMPLETED || b.status === TaskStatus.CANCELLED;

        if (isCompletedA !== isCompletedB) {
            return isCompletedA ? 1 : -1; // Completed goes to bottom
        }

        // If both are uncompleted, sort by Date Descending (Newest first)
        // If both are completed, sort by Date Descending as well
        return new Date(b.scheduledTime).getTime() - new Date(a.scheduledTime).getTime();
    });
  }, [orders, filterType, searchTerm]);

  const getDisplayTime = (order: Order) => {
      const dateOpts: Intl.DateTimeFormatOptions = { month: '2-digit', day: '2-digit', hour: '2-digit', minute:'2-digit' };
      const lang = language === 'zh' ? 'zh-CN' : 'en-US';
      
      if (order.type === TaskType.DELIVERY) {
          // Expected Pickup Time
          return (
              <div className="flex items-center text-sm text-gray-600">
                  <span className="mr-2 shrink-0"><Icons.Clock /></span>
                  <span>
                      {t('list.pickupTime')} 
                      {new Date(order.pickupData?.scheduledTime || order.scheduledTime).toLocaleString(lang, dateOpts)}
                  </span>
              </div>
          );
      } else {
          // Collection: Actual Return Time OR Scheduled Return Time
          const hasReturned = !!order.returnData?.customerReturn;
          const time = hasReturned 
            ? order.returnData!.customerReturn!.time 
            : order.returnData?.scheduledTime || order.scheduledTime;
          
          return (
              <div className="flex items-center text-sm text-gray-600">
                  <span className="mr-2 shrink-0"><Icons.Clock /></span>
                  <span className={hasReturned ? 'font-medium text-brand-600' : ''}>
                      {hasReturned ? t('list.returnTime') : t('list.schedReturnTime')}
                      {new Date(time).toLocaleString(lang, dateOpts)}
                  </span>
              </div>
          );
      }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
        <div className="bg-brand-600 pb-16 pt-6 px-4">
             <div className="flex justify-between items-center mb-4">
                <h1 className="text-white text-xl font-bold">{t('app.title')}</h1>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
                        className="bg-white/20 p-2 rounded-full text-white text-xs font-bold w-8 h-8 flex items-center justify-center"
                    >
                        {language === 'en' ? 'ZH' : 'EN'}
                    </button>
                    <div className="bg-white/20 p-2 rounded-full text-white">
                        <Icons.User />
                    </div>
                </div>
             </div>
             
             {/* Search Bar */}
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Icons.Search />
                </div>
                <input
                type="text"
                placeholder={t('search.placeholder')}
                className="block w-full pl-10 pr-3 py-3 border-none rounded-lg leading-5 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50 sm:text-sm shadow-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

      {/* Tabs */}
      <div className="px-4 -mt-10 mb-4">
        <div className="bg-white rounded-lg p-1 shadow-md flex">
            {[
                { id: 'ALL', label: t('tab.all') },
                { id: 'DELIVERY', label: t('tab.delivery') },
                { id: 'COLLECTION', label: t('tab.collection') }
            ].map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setFilterType(tab.id as FilterTab)}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all whitespace-nowrap ${
                        filterType === tab.id 
                        ? 'bg-brand-600 text-white shadow' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3 no-scrollbar">
        {filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <p>{t('list.empty')}</p>
            </div>
        ) : (
            filteredOrders.map(order => (
            <Card key={order.id} onClick={() => onSelectOrder(order)} className="p-4 border-l-4 border-l-brand-600">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-gray-900 text-sm">{order.id}</span>
                            <StatusBadge status={order.status} />
                        </div>
                    </div>
                    <TypeBadge type={order.type} isSelfService={order.isSelfService} />
                </div>

                <div className="mb-3">
                    <div className="flex items-start text-sm text-gray-600 mb-1">
                        <span className="mt-0.5 mr-2 shrink-0"><Icons.MapPin /></span>
                        <span className="line-clamp-2">{order.location.address}</span>
                    </div>
                    {getDisplayTime(order)}
                </div>

                {order.vehicle && (
                    <div className="pt-3 border-t border-gray-100 flex items-center gap-3">
                         <div className="bg-gray-100 p-1.5 rounded text-gray-600">
                             <Icons.Car />
                         </div>
                         <div className="flex flex-col">
                             <span className="text-sm font-bold text-gray-800">{order.vehicle.licensePlate}</span>
                             <span className="text-xs text-gray-500">{order.vehicle.model}</span>
                         </div>
                    </div>
                )}
            </Card>
            ))
        )}
      </div>
    </div>
  );
};

export default TaskListView;
