import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';

type Notification = {
  title: string;
  body: string;
  data?: any;
};

type NotificationContextType = {
  showModal: boolean;
  notification: Notification | null;
  showNotification: (notification: Notification) => void;
  hideNotification: () => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);

  // Track app state to prevent notifications from being lost when app is in background
  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => {
      subscription.remove();
    };
  }, []);

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    // If app comes to foreground and we have a notification, ensure modal is shown
    if (nextAppState === 'active' && notification && !showModal) {
      setShowModal(true);
    }
  };

  const showNotification = (newNotification: Notification) => {
    // First set the notification data
    setNotification(newNotification);
    
    // Use setTimeout to ensure the notification is set before showing the modal
    // This helps avoid race conditions in React's state updates
    setTimeout(() => {
      setShowModal(true);
    }, 100);
  };

  const hideNotification = () => {
    setShowModal(false);
    
    // Clear the notification data after animation completes
    setTimeout(() => {
      if (!showModal) { // Double check modal is still hidden
        setNotification(null);
      }
    }, 300);
  };

  return (
    <NotificationContext.Provider
      value={{
        showModal,
        notification,
        showNotification,
        hideNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};