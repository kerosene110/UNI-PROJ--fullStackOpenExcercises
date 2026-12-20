import { Button, Link, Paper, Stack, Typography } from '@mui/material'

const LikeLine = ({ blog, handleLike, user }) => {
  return (
    <Stack direction='row' alignItems='center' spacing={2} sx={{ mt: 3, mb: 3 }}>
      <Typography component='span' fontWeight={700}>likes {blog.likes}</Typography>
      {user && (
        <Button variant='contained' size='small' onClick={() => handleLike(blog)}>
          like
        </Button>
      )}
    </Stack>
  )
}

const DeleteButton = ({ blog, handleDelete, user }) => {
  if (!user || !blog.user || user.username !== blog.user.username) {
    return null
  }

  return (
    <Button color='error' variant='outlined' size='small' onClick={() => handleDelete(blog)}>
      remove
    </Button>
  )
}

const Blog = ({ blog, user, handleLike, handleDelete }) => {
  if (!blog) {
    return null
  }

  return (
    <Paper
      className='blog'
      component='article'
      elevation={3}
      sx={{ maxWidth: 760, mx: 'auto', my: 5, overflow: 'hidden', borderRadius: 3 }}
    >
      <Stack spacing={1} sx={{ p: { xs: 3, sm: 5 }, bgcolor: 'grey.50', borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant='overline' color='primary.main' fontWeight={700}>
          Blog post
        </Typography>
        <Typography component='h1' variant='h3' sx={{ color: 'text.primary', fontWeight: 700 }}>
          {blog.title}
        </Typography>
        <Typography variant='subtitle1' color='text.secondary'>
          by {blog.author}
        </Typography>
      </Stack>
      <Stack spacing={1} sx={{ p: { xs: 3, sm: 5 } }}>
        <Link href={blog.url} target='_blank' rel='noreferrer' sx={{ overflowWrap: 'anywhere' }}>
          {blog.url}
        </Link>
        <LikeLine blog={blog} handleLike={handleLike} user={user}></LikeLine>
        <Typography variant='body2' color='text.secondary'>
          Posted by {blog.user?.name || blog.user?.username || 'Unknown blogger'}
        </Typography>
        <DeleteButton blog={blog} handleDelete={handleDelete} user={user}></DeleteButton>
      </Stack>
    </Paper>
  )
}

export default Blog