import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'
import SearchPage from './pages/SearchPage'
import BookPage from './pages/BookPage'
import MyBooksPage from './pages/MyBooksPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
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
  )
}

export default App
