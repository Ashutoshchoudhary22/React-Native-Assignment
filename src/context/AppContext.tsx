import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Post, AppState, AppError } from '../types';
import { apiService } from '../services/api';

interface AppStateContext {
  posts: Post[];
  state: AppState;
  error: AppError | null;
  searchQuery: string;
  fetchPosts: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  refreshPosts: () => Promise<void>;
}

const AppContext = createContext<AppStateContext | undefined>(undefined);

type AppAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Post[] }
  | { type: 'FETCH_ERROR'; payload: AppError }
  | { type: 'SET_SEARCH_QUERY'; payload: string };

interface AppStateValue {
  posts: Post[];
  state: AppState;
  error: AppError | null;
  searchQuery: string;
}

const initialState: AppStateValue = {
  posts: [],
  state: 'idle',
  error: null,
  searchQuery: '',
};

function appReducer(
  state: AppStateValue,
  action: AppAction
): AppStateValue {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, state: 'loading', error: null };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        posts: action.payload,
        state: 'success',
        error: null,
      };
    case 'FETCH_ERROR':
      return {
        ...state,
        state: 'error',
        error: action.payload,
      };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const fetchPosts = async () => {
    dispatch({ type: 'FETCH_START' });
    try {
      const posts = await apiService.getPosts();
      dispatch({ type: 'FETCH_SUCCESS', payload: posts });
    } catch (error) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: {
          message: error instanceof Error ? error.message : 'Failed to fetch posts',
        },
      });
    }
  };

  const refreshPosts = async () => {
    await fetchPosts();
  };

  const setSearchQuery = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const value: AppStateContext = {
    posts: state.posts,
    state: state.state,
    error: state.error,
    searchQuery: state.searchQuery,
    fetchPosts,
    setSearchQuery,
    refreshPosts,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

