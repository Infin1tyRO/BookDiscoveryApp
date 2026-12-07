export const STATUSES = [
  { value: 'want', label: 'Vreau sa citesc' },
  { value: 'reading', label: 'Citesc' },
  { value: 'finished', label: 'Terminata' },
]

export function libraryReducer(items, action) {
  switch (action.type) {
    case 'SET_STATUS': {
      const exists = items.some((item) => item.book.id === action.book.id)
      if (exists) {
        return items.map((item) =>
          item.book.id === action.book.id ? { ...item, status: action.status } : item
        )
      }
      return [...items, { book: action.book, status: action.status, rating: 0, note: '' }]
    }
    case 'SET_REVIEW':
      return items.map((item) =>
        item.book.id === action.id ? { ...item, rating: action.rating, note: action.note } : item
      )
    case 'REMOVE':
      return items.filter((item) => item.book.id !== action.id)
    default:
      return items
  }
}
