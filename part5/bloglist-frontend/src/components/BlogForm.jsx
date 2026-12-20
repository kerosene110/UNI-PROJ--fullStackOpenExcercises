import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    const blog = {
      title: event.target.elements.namedItem('title').value,
      author: event.target.elements.namedItem('author').value,
      url: event.target.elements.namedItem('url').value,
    }

    const created = await createBlog(blog)
    if (created) {
      event.target.reset()
      navigate('/')
    }
  }

  return (
    <div>
      <h2>Create new</h2>
      <form onSubmit={handleSubmit}>
        <div><TextField label="title" name="title" variant='outlined' multiline /></div>
        <div><TextField label="author" name="author" variant='outlined' multiline /></div>
        <div><TextField label="url" name="url" variant='outlined' multiline /></div>
        <Button type="submit" variant="contained" style={{ marginTop: 10 }}>create</Button>
      </form>
    </div>
  )
}

export default BlogForm