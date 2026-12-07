import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { libraryReducer } from '../library'

const LibraryContext = createContext(null)

export function LibraryProvider({ children }) {
  const [items, setItems] = useLocalStorage('my-books', [])

  const dispatch = (action) => {
    setItems((current) => libraryReducer(current, action))
  }

  const getItem = (id) => items.find((item) => item.book.id === id)

  return (
    <LibraryContext value={{ items, dispatch, getItem }}>
      {children}
    </LibraryContext>
  )
}

export function useLibrary() {
  const context = useContext(LibraryContext)
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider')
  }
  return context
}
