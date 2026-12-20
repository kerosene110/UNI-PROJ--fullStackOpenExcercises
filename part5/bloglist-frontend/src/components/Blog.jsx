import { useState } from 'react'
import { Link } from 'react-router-dom'

const LikeLine = ({ blog, handleLike }) => {
  return (
    <p className='likes'>
      likes {blog.likes}
      <button onClick={() => handleLike(blog)}>like</button>
    </p>
  )
}

const DeleteButton = ({ blog, handleDelete }) => {
  const loggedUser = JSON.parse(window.localStorage.getItem('loggedUser') || null)

  if (blog.user === null ||
    loggedUser === null ||
    blog.user.username !== loggedUser.username) {
    return null
  }

  return (<button onClick={() => handleDelete(blog)}>remove</button>)
}

const Blog = ({ blog, user, handleLike, handleDelete }) => {
  const [visible, setVisible] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
    display: ''
  }

  // Add css classes to help with testing
  return (
    <div style={blogStyle} className='blog'>
      <div>
        {blog.title} {'by ' + blog.author + ' '}
        <button onClick={() => setVisible(!visible)}>
          {visible ? 'hide' : 'view'}
        </button>
      </div>
      {visible && (
        <div>
          <p>{blog.url}</p>
          <LikeLine blog={blog} handleLike={handleLike}></LikeLine>
          <p>{blog.user === null ? 'null' : blog.user.name}</p>
          {(blog.user === null ||
            user === null ||
            blog.user.username !== user.username ) ? null : (
              <DeleteButton blog={blog} handleDelete={handleDelete}></DeleteButton>
            )}
        </div>
      )}
    </div>
  )
}

export default Blog