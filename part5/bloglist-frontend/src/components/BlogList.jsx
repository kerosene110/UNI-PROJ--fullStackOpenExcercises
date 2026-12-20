import { SuccessNotification, ErrorNotification } from './Notification'
import { Link } from 'react-router-dom'
// import Togglable from './Togglable'
// import BlogForm from './BlogForm'


const BlogList = ({ blogs, successMessage, errorMessage }) => {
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
          <li key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>
              {blog.title + ' by ' + blog.author + ' '}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BlogList