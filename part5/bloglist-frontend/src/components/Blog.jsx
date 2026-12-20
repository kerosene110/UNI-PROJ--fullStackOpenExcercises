const LikeLine = ({ blog, handleLike, user }) => {
  return (
    <p className='likes'>
      likes {blog.likes}
      {user && <button onClick={() => handleLike(blog)}>like</button>}
    </p>
  )
}

const DeleteButton = ({ blog, handleDelete, user }) => {
  if (!user || !blog.user || user.username !== blog.user.username) {
    return null
  }

  return (<button onClick={() => handleDelete(blog)}>remove</button>)
}

const Blog = ({ blog, user, handleLike, handleDelete, visible }) => {

  if (!blog) {
    return null
  }

  // const blogStyle = {
  //   paddingTop: 10,
  //   paddingLeft: 2,
  //   border: 'solid',
  //   borderWidth: 1,
  //   marginBottom: 5,
  //   display: ''
  // }

  // Add css classes to help with testing
  return (
    <div className='blog'>
      <div>
        <h3>{blog.title + ' by ' + blog.author + ' '}</h3>
      </div>
      {visible && (
        <div>
          <a href={blog.url}>{blog.url}</a>
          <LikeLine blog={blog} handleLike={handleLike} user={user}></LikeLine>
          <p>{blog.user === null ? 'null' : blog.user.name}</p>
          <DeleteButton blog={blog} handleDelete={handleDelete} user={user}></DeleteButton>
        </div>
      )}
    </div>
  )
}

export default Blog