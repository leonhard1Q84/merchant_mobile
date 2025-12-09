
import React, { useState } from 'react';
import LoginView from './views/LoginView';
import TaskListView from './views/TaskListView';
import TaskDetailView from './views/TaskDetailView';
import { DeliveryForm, CollectionForm } from './views/ActionForms';
import { Order, ViewState, TaskType, TaskStatus } from './types';
import { MOCK_ORDERS } from './constants';
import { LanguageProvider } from './i18n';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('LOGIN');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  const handleLogin = () => {
      setCurrentView('LIST');
  };

  const handleSelectOrder = (order: Order) => {
    setSelectedOrder(order);
    setCurrentView('DETAIL');
  };

  const handleBackToList = () => {
    setSelectedOrder(null);
    setCurrentView('LIST');
  };

  const handleStartAction = () => {
    if (!selectedOrder) return;
    if (selectedOrder.type === TaskType.DELIVERY) {
      setCurrentView('ACTION_DELIVERY');
    } else {
      setCurrentView('ACTION_COLLECTION');
    }
  };

  const handleCompleteAction = (data?: any) => {
    if (selectedOrder) {
        // Update local state to reflect completion
        setOrders(prev => prev.map(o => {
            if (o.id === selectedOrder.id) {
                return {
                    ...o,
                    status: TaskStatus.COMPLETED,
                    collectionResult: o.type === TaskType.COLLECTION ? data : undefined
                };
            }
            return o;
        }));
    }
    // Return to list
    handleBackToList();
  };

  // Router
  const renderContent = () => {
    switch (currentView) {
      case 'LOGIN':
          return <LoginView onLogin={handleLogin} />;
      
      case 'LIST':
        return <TaskListView orders={orders} onSelectOrder={handleSelectOrder} />;
      
      case 'DETAIL':
        if (!selectedOrder) return <TaskListView orders={orders} onSelectOrder={handleSelectOrder} />;
        return (
          <TaskDetailView 
            order={orders.find(o => o.id === selectedOrder.id) || selectedOrder} 
            onBack={handleBackToList} 
            onAction={handleStartAction} 
          />
        );

      case 'ACTION_DELIVERY':
        if (!selectedOrder) return null;
        return (
          <DeliveryForm 
            order={selectedOrder} 
            onBack={() => setCurrentView('DETAIL')} 
            onComplete={handleCompleteAction}
          />
        );

      case 'ACTION_COLLECTION':
        if (!selectedOrder) return null;
        return (
          <CollectionForm 
            order={selectedOrder} 
            onBack={() => setCurrentView('DETAIL')} 
            onComplete={handleCompleteAction} 
          />
        );

      default:
        return <LoginView onLogin={handleLogin} />;
    }
  };

  return (
    <div className="w-full h-screen max-w-md mx-auto bg-white shadow-2xl overflow-hidden relative text-gray-800">
      {renderContent()}
    </div>
  );
};

const App: React.FC = () => {
    return (
        <LanguageProvider>
            <AppContent />
        </LanguageProvider>
    )
}

export default App;
