import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'
import SearchPage from './pages/SearchPage'
import BookPage from './pages/BookPage'
import MyBooksPage from './pages/MyBooksPage'
import NotFoundPage from './pages/NotFoundPage'
import { LibraryProvider } from './context/LibraryContext'

function App() {
  return (
    <LibraryProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<SearchPage />} />
            <Route path="/book/:id" element={<BookPage />} />
            <Route path="/my-books" element={<MyBooksPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LibraryProvider>
  )
}

export default App
