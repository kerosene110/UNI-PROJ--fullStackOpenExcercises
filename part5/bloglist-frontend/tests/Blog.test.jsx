import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../src/components/Blog'
import BlogForm from '../src/components/BlogForm'

test('Blog information and the number of likes are displayed to unauthenticated users, buttons are not displayed',
  async () => {
    const blog = {
      title: 'A title',
      author: 'An author',
      url: 'http://example.com',
      likes: 0,
      user: {
        username: 'testuser'
      }
    }

    const { container } = render(<Blog blog={blog} />)

    expect(container).toHaveTextContent('A title')
    expect(container).toHaveTextContent('An author')
    expect(container).toHaveTextContent('http://example.com')
    expect(container).toHaveTextContent('likes 0')

    const likeButton = screen.queryByText('like')
    const viewButton = screen.queryByText('view')
    expect(likeButton).not.toBeInTheDocument()
    expect(viewButton).not.toBeInTheDocument()
  })

test('Authenticated users who are not the blog\'s creator are shown only the like button',
  async () => {
    const blog = {
      title: 'A title',
      author: 'An author',
      url: 'http://example.com',
      likes: 0,
      user: {
        username: 'testuser'
      }
    }

    const user = {
      username: 'anotheruser'
    }

    const { container } = render(<Blog blog={blog} user={user} />)

    expect(container).toHaveTextContent('A title')
    expect(container).toHaveTextContent('An author')
    expect(container).toHaveTextContent('http://example.com')
    expect(container).toHaveTextContent('likes 0')

    const likeButton = screen.queryByText('like')
    const removeButton = screen.queryByText('remove')
    expect(likeButton).toBeInTheDocument()
    expect(removeButton).not.toBeInTheDocument()
  }
)

test('The blog’s creator is also shown the delete button',
  async () => {
    const blog = {
      title: 'A title',
      author: 'An author',
      url: 'http://example.com',
      likes: 0,
      user: {
        username: 'creator'
      }
    }

    const user = {
      username: 'creator'
    }

    const { container } = render(<Blog blog={blog} user={user} />)

    expect(container).toHaveTextContent('A title')
    expect(container).toHaveTextContent('An author')
    expect(container).toHaveTextContent('http://example.com')
    expect(container).toHaveTextContent('likes 0')

    const likeButton = screen.queryByText('like')
    const removeButton = screen.queryByText('remove')
    expect(likeButton).toBeInTheDocument()
    expect(removeButton).toBeInTheDocument()
  }
)