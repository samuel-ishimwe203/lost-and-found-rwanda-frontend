// store/useNotificationStore.js
import { create } from 'zustand'
import * as notificationService from '../services/notification.service'

const useNotificationStore = create((set, get) => ({
  // State
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,
  isSubscribed: false,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0
  },

  // Actions
  getNotifications: async (params = {}) => {
    set({ loading: true, error: null })
    
    try {
      const response = await notificationService.getNotifications({
        page: get().pagination.page,
        limit: get().pagination.limit,
        ...params
      })
      
      const data = response.notifications || response
      const unread = data.filter?.(n => !n.read)?.length || response.unreadCount || 0
      
      set({ 
        notifications: data,
        unreadCount: unread,
        pagination: {
          page: response.page || 1,
          limit: response.limit || 20,
          total: response.total || 0,
          totalPages: response.totalPages || 0
        },
        loading: false 
      })
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch notifications', 
        loading: false 
      })
      throw error
    }
  },

  markAsRead: async (notificationId) => {
    set({ loading: true, error: null })
    
    try {
      const response = await notificationService.markAsRead(notificationId)
      
      set(state => {
        const updatedNotifications = state.notifications.map(notif => 
          notif.id === notificationId ? { ...notif, read: true } : notif
        )
        
        return {
          notifications: updatedNotifications,
          unreadCount: Math.max(0, state.unreadCount - 1),
          loading: false
        }
      })
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to mark notification as read', 
        loading: false 
      })
      throw error
    }
  },

  markAllAsRead: async () => {
    set({ loading: true, error: null })
    
    try {
      const response = await notificationService.markAllAsRead?.()
      
      set(state => ({
        notifications: state.notifications.map(notif => ({ ...notif, read: true })),
        unreadCount: 0,
        loading: false
      }))
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to mark all as read', 
        loading: false 
      })
      throw error
    }
  },

  deleteNotification: async (notificationId) => {
    set({ loading: true, error: null })
    
    try {
      const response = await notificationService.deleteNotification(notificationId)
      
      set(state => {
        const deletedNotification = state.notifications.find(n => n.id === notificationId)
        const wasUnread = deletedNotification && !deletedNotification.read
        
        return {
          notifications: state.notifications.filter(notif => notif.id !== notificationId),
          unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
          loading: false
        }
      })
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to delete notification', 
        loading: false 
      })
      throw error
    }
  },

  subscribeToNotifications: async () => {
    set({ loading: true, error: null })
    
    try {
      const response = await notificationService.subscribeToNotifications()
      
      set({ 
        isSubscribed: true,
        loading: false 
      })
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to subscribe to notifications', 
        loading: false 
      })
      throw error
    }
  },

  // Real-time notification handling (for WebSocket)
  addNotification: (notification) => {
    set(state => ({
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + (notification.read ? 0 : 1)
    }))
  },

  removeNotification: (notificationId) => {
    set(state => ({
      notifications: state.notifications.filter(n => n.id !== notificationId)
    }))
  },

  updateNotification: (notificationId, updates) => {
    set(state => ({
      notifications: state.notifications.map(n => 
        n.id === notificationId ? { ...n, ...updates } : n
      )
    }))
  },

  setPagination: (pagination) => {
    set({ pagination: { ...get().pagination, ...pagination } })
  },

  clearNotifications: () => {
    set({ 
      notifications: [], 
      unreadCount: 0,
      error: null 
    })
  },

  clearError: () => {
    set({ error: null })
  }
}))

export default useNotificationStore