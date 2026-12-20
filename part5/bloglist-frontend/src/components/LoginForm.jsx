import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { ErrorNotification } from './Notification'
import blogService from '../services/blogs'
import loginService from '../services/login'

import { TextField, Button } from '@mui/material'

const LoginForm = ({ setUser }) => {
  const [errorMessage, setErrorMessage] = useState(null)
  const [username, setUsername] = useState('test_case_user')
  const [password, setPassword] = useState('test_case_pw')
  const navigate = useNavigate()

  const handleLogin = async event => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })

      window.localStorage.setItem('loggedUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      navigate('/')
    } catch (error) {
      console.error(error)
      setErrorMessage('wrong credentials')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const loginForm = () => (
    <form onSubmit={handleLogin}>
      <div>
        <TextField label="username"
          type="text"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
          variant="standard"
        />
      </div>

      <div>
        <TextField label="password"
          type="password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
          variant="standard"
        />
      </div>

      <div>
        <Button type="submit" variant="contained" style={{ marginTop: 10 }}>login</Button>
      </div>
    </form>
  )

  return (
    <div>
      <div>
        <h2>Log in to application</h2>
        <ErrorNotification message={errorMessage} /></div>
      {loginForm()}
    </div>
  )
}

export default LoginForm