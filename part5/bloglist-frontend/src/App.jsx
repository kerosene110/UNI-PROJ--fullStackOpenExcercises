import { useState, useEffect } from 'react'
import {
  Routes, Route, Link, useMatch
} from 'react-router-dom'

import BlogList from './components/BlogList'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import blogService from './services/blogs'

const App = () => {
  const [user, setUser] = useState(null)
  const [blogs, setBlogs] = useState([])
  const [errorMessage, setErrorMessage] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)

  // const blogFormRef = useRef()
  useEffect(() => {
    blogService.getAll().then(initialBlogs =>
      setBlogs(initialBlogs)
    )
  }, [])

  const handleLike = async blog => {
    try {
      const updatedBlog = await blogService.update(blog.id, {
        ...blog,
        likes: blog.likes + 1
      })
      setBlogs(currentBlogs =>
        currentBlogs.map(currentBlog =>
          currentBlog.id === updatedBlog.id ? updatedBlog : currentBlog
        )
      )
    } catch (error) {
      console.error(error)
      setErrorMessage('Failed to like blog: ' + error)
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const handleDelete = async blog => {
    const confirmed = window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)
    if (!confirmed) {
      return
    }

    try {
      const response = await blogService.del(blog.id)
      if (response.status === 204) {
        setBlogs(currentBlogs =>
          currentBlogs.filter(currentBlog => currentBlog.id !== blog.id)
        )
      }
    } catch (error) {
      console.error(error)
      setErrorMessage('Failed to delete blog: ' + error)
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedUser')
    setUser(null)
  }


  const padding = {
    padding: 5
  }
  const match = useMatch('/blogs/:id')
  const blog = match ? blogs.find(blog => blog.id === match.params.id) : null

  return (
    <div>

      <div>
        <Link style={padding} to="/">blogs</Link>
        {user ? <button onClick={handleLogout}>logout</button> : <Link stype={padding} to="/login">login</Link>}
      </div>

      <Routes>
        <Route path="/" element={
          <BlogList blogs={blogs}
            successMessage={successMessage} errorMessage={errorMessage}
          />}
        />
        <Route path="/login" element={<LoginForm setUser={setUser} />} />
        <Route path="/blogs/:id" element={
          <Blog blog={blog} user={user}
            handleDelete={handleDelete} handleLike={handleLike}
            visible={true}
          />
        }>
        </Route>
      </Routes>

      {/* <Footer /> */}
    </div>
  )
}

export default App