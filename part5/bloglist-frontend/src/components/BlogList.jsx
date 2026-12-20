import { SuccessNotification, ErrorNotification } from './Notification'
import { Link } from 'react-router-dom'
// import Togglable from './Togglable'
// import BlogForm from './BlogForm'


const BlogList = ({ blogs, successMessage, errorMessage }) => {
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