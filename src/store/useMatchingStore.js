// store/useMatchingStore.js
import { create } from 'zustand'
import { matchingService } from '../services/matching.service'

const useMatchingStore = create((set, get) => ({
  // State
  matches: [],
  foundMatches: [],
  lostMatches: [],
  selectedMatch: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  },

  // Actions
  getMatches: async (itemId, params = {}) => {
    set({ loading: true, error: null })
    
    try {
      const response = await matchingService.getMatches(itemId, {
        page: get().pagination.page,
        limit: get().pagination.limit,
        ...params
      })
      
      set({ 
        matches: response.data.matches || response.data,
        pagination: {
          page: response.data.page || 1,
          limit: response.data.limit || 10,
          total: response.data.total || 0,
          totalPages: response.data.totalPages || 0
        },
        loading: false 
      })
      
      return response.data
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch matches', 
        loading: false 
      })
      throw error
    }
  },

  getFoundMatches: async (lostItemId, params = {}) => {
    set({ loading: true, error: null })
    
    try {
      const response = await matchingService.getFoundMatches(lostItemId, {
        page: get().pagination.page,
        limit: get().pagination.limit,
        ...params
      })
      
      set({ 
        foundMatches: response.data.matches || response.data,
        pagination: {
          page: response.data.page || 1,
          limit: response.data.limit || 10,
          total: response.data.total || 0,
          totalPages: response.data.totalPages || 0
        },
        loading: false 
      })
      
      return response.data
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch found matches', 
        loading: false 
      })
      throw error
    }
  },

  getLostMatches: async (foundItemId, params = {}) => {
    set({ loading: true, error: null })
    
    try {
      const response = await matchingService.getLostMatches(foundItemId, {
        page: get().pagination.page,
        limit: get().pagination.limit,
        ...params
      })
      
      set({ 
        lostMatches: response.data.matches || response.data,
        pagination: {
          page: response.data.page || 1,
          limit: response.data.limit || 10,
          total: response.data.total || 0,
          totalPages: response.data.totalPages || 0
        },
        loading: false 
      })
      
      return response.data
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch lost matches', 
        loading: false 
      })
      throw error
    }
  },

  createMatch: async (data) => {
    set({ loading: true, error: null })
    
    try {
      const response = await matchingService.createMatch(data)
      
      // Add new match to appropriate list
      const newMatch = response.data
      
      if (data.lostItemId && !data.foundItemId) {
        set(state => ({ 
          foundMatches: [newMatch, ...state.foundMatches],
          loading: false 
        }))
      } else if (data.foundItemId && !data.lostItemId) {
        set(state => ({ 
          lostMatches: [newMatch, ...state.lostMatches],
          loading: false 
        }))
      } else {
        set(state => ({ 
          matches: [newMatch, ...state.matches],
          loading: false 
        }))
      }
      
      return response.data
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to create match', 
        loading: false 
      })
      throw error
    }
  },

  updateMatchStatus: async (matchId, status, notes = '') => {
    set({ loading: true, error: null })
    
    try {
      const response = await matchingService.updateMatchStatus(matchId, { status, notes })
      const updatedMatch = response.data
      
      set(state => ({
        matches: state.matches.map(m => m.id === matchId ? updatedMatch : m),
        foundMatches: state.foundMatches.map(m => m.id === matchId ? updatedMatch : m),
        lostMatches: state.lostMatches.map(m => m.id === matchId ? updatedMatch : m),
        selectedMatch: state.selectedMatch?.id === matchId ? updatedMatch : state.selectedMatch,
        loading: false
      }))
      
      return response.data
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to update match status', 
        loading: false 
      })
      throw error
    }
  },

  getMatchDetails: async (matchId) => {
    set({ loading: true, error: null })
    
    try {
      const response = await matchingService.getMatchDetails(matchId)
      
      set({ 
        selectedMatch: response.data,
        loading: false 
      })
      
      return response.data
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch match details', 
        loading: false 
      })
      throw error
    }
  },

  clearMatches: () => {
    set({ 
      matches: [], 
      foundMatches: [], 
      lostMatches: [],
      selectedMatch: null,
      error: null 
    })
  },

  setPagination: (pagination) => {
    set({ pagination: { ...get().pagination, ...pagination } })
  },

  clearError: () => {
    set({ error: null })
  }
}))

export default useMatchingStore