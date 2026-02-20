// store/useMessageStore.js
import { create } from 'zustand'
import * as messageService from "../services/message.service"

const useMessageStore = create((set, get) => ({
  // State
  messages: [],
  unreadCount: 0,
  selectedMessage: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0
  },

  // Actions
  getUserMessages: async (params = {}) => {
    set({ loading: true, error: null })
    
    try {
      const response = await messageService.getUserMessages({
        page: get().pagination.page,
        limit: get().pagination.limit,
        ...params
      })
      
      set({ 
        messages: response.messages || response,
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
        error: error.response?.data?.message || 'Failed to fetch messages', 
        loading: false 
      })
      throw error
    }
  },

  sendMessage: async (messageData) => {
    set({ loading: true, error: null })
    
    try {
      const response = await messageService.sendMessage(messageData)
      
      set(state => ({ 
        messages: [response, ...state.messages],
        loading: false 
      }))
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to send message', 
        loading: false 
      })
      throw error
    }
  },

  replyToMessage: async (replyData) => {
    set({ loading: true, error: null })
    
    try {
      const response = await messageService.replyToMessage(replyData)
      
      set(state => ({
        messages: state.messages.map(msg => 
          msg.id === response.id ? response : msg
        ),
        selectedMessage: state.selectedMessage?.id === response.id ? response : state.selectedMessage,
        loading: false
      }))
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to reply to message', 
        loading: false 
      })
      throw error
    }
  },

  markMessageAsRead: async (messageId) => {
    set({ loading: true, error: null })
    
    try {
      const response = await messageService.markMessageAsRead(messageId)
      
      set(state => {
        const updatedMessages = state.messages.map(msg => 
          msg.id === messageId ? { ...msg, read: true } : msg
        )
        
        return {
          messages: updatedMessages,
          unreadCount: Math.max(0, state.unreadCount - 1),
          selectedMessage: state.selectedMessage?.id === messageId 
            ? { ...state.selectedMessage, read: true } 
            : state.selectedMessage,
          loading: false
        }
      })
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to mark message as read', 
        loading: false 
      })
      throw error
    }
  },

  getUnreadMessageCount: async () => {
    set({ loading: true, error: null })
    
    try {
      const response = await messageService.getUnreadMessageCount()
      
      set({ 
        unreadCount: response.count || 0,
        loading: false 
      })
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to get unread count', 
        loading: false 
      })
      throw error
    }
  },

  deleteMessage: async (messageId) => {
    set({ loading: true, error: null })
    
    try {
      const response = await messageService.deleteMessage(messageId)
      
      set(state => ({
        messages: state.messages.filter(msg => msg.id !== messageId),
        selectedMessage: state.selectedMessage?.id === messageId ? null : state.selectedMessage,
        loading: false
      }))
      
      return response
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to delete message', 
        loading: false 
      })
      throw error
    }
  },

  selectMessage: (message) => {
    set({ selectedMessage: message })
  },

  clearSelectedMessage: () => {
    set({ selectedMessage: null })
  },

  setPagination: (pagination) => {
    set({ pagination: { ...get().pagination, ...pagination } })
  },

  clearMessages: () => {
    set({ 
      messages: [], 
      selectedMessage: null,
      error: null 
    })
  },

  clearError: () => {
    set({ error: null })
  }
}))

export default useMessageStore