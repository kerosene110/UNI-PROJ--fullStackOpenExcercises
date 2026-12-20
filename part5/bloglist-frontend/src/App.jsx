import { useState, useEffect } from 'react'
import {
  Routes, Route, Link, useMatch, useNavigate
} from 'react-router-dom'

import BlogList from './components/BlogList'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import blogService from './services/blogs'
import BlogForm from './components/BlogForm'

import { Container, Typography, AppBar, Toolbar, Button } from '@mui/material'

const App = () => {
  const [user, setUser] = useState(null)
  const [blogs, setBlogs] = useState([])
  const [errorMessage, setErrorMessage] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)

  const navigate = useNavigate()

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
        navigate('/')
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
    navigate('/')
  }

  const createBlog = async blogObject => {
    try {
      const newBlog = await blogService.create(blogObject)
      const blogWithUser = {
        ...newBlog,
        user: { username: user.username, name: user.name }
      }
      setBlogs(blogs.concat(blogWithUser))
      setSuccessMessage(`a new blog ${newBlog.title} by ${newBlog.author} added`)
      setTimeout(() => {
        setSuccessMessage(null)
      }, 5000)
      return true
    } catch (error) {
      console.error(error)
      setErrorMessage('failed to create blog')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
      return false
    }
  }

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  const match = useMatch('/blogs/:id')
  const blog = match ? blogs.find(blog => blog.id === match.params.id) : null

  return (
    <Container>

      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Blog App
          </Typography>
          <Button color="inherit" component={Link} to="/" sx={style}>blogs</Button>
          {user && <Button color="inherit" component={Link} to="/create" sx={style}>new blog</Button>}
          {user ?
            <Button color="inherit" onClick={handleLogout} sx={style}>logout</Button>
            : <Button color="inherit" component={Link} to="/login" sx={style}>login</Button>
          }
        </Toolbar>
      </AppBar>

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
          />
        } />
        <Route path="/create" element={<BlogForm createBlog={createBlog} />} />
      </Routes>

      {/* <Footer /> */}
    </Container>
  )
}

export default App