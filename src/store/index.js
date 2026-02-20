// store/index.js
import useAuthStore from './auth';
import useMessageStore from './useMessageStore';
import useMatchingStore from './useMatchingStore';
import useNotificationStore from './useNotificationStore';

export {
  useAuthStore,
  useMessageStore,
  useMatchingStore,
  useNotificationStore
};

// Optional: Create a combined hook if needed
export const useStore = () => ({
  auth: useAuthStore(),
  messages: useMessageStore(),
  matches: useMatchingStore(),
  notifications: useNotificationStore()
});