import { useState, useEffect } from 'react'

import { SuccessNotification, ErrorNotification } from './Notification'
import Blog from './Blog'
// import Togglable from './Togglable'
// import BlogForm from './BlogForm'

import blogService from '../services/blogs'


const BlogList = ({ user }) => {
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

  // const createBlog = async blogObject => {
  //   blogFormRef.current.toggleVisibility()

  //   try {
  //     const newBlog = await blogService.create(blogObject)
  //     const blogWithUser = {
  //       ...newBlog,
  //       user: { username: user.username, name: user.name }
  //     }
  //     setBlogs(blogs.concat(blogWithUser))
  //     setSuccessMessage(`a new blog ${newBlog.title} by ${newBlog.author} added`)
  //     setTimeout(() => {
  //       setSuccessMessage(null)
  //     }, 5000)
  //     return true
  //   } catch (error) {
  //     console.error(error)
  //     setErrorMessage('failed to create blog')
  //     setTimeout(() => {
  //       setErrorMessage(null)
  //     }, 5000)
  //     return false
  //   }
  // }

  return (
    <div>
      <h2>blogs</h2>
      <SuccessNotification message={successMessage} />
      <ErrorNotification message={errorMessage} />
      {/* {user && (<p>{user.name} logged in <button onClick={handleLogout}>logout</button></p>)} */}

      {/* <h2>create new</h2>
      <Togglable buttonLabel="create new blog" hideLabel="cancel" ref={blogFormRef}>
        <BlogForm
          createBlog={createBlog}
        />
      </Togglable> */}

      <ul>
        {blogs.sort((a, b) => (b.likes - a.likes)).map(blog => (
          <Blog
            key={blog.id}
            user={user}
            blog={blog}
            handleLike={handleLike}
            handleDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  )
}

export default BlogList