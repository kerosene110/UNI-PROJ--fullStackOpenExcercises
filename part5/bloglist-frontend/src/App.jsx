import { useState } from 'react'
import {
  Routes, Route, Link
} from 'react-router-dom'

import BlogList from './components/BlogList'
import LoginForm from './components/LoginForm'

const App = () => {
  const [user, setUser] = useState(null)
  const handleLogout = () => {
    window.localStorage.removeItem('loggedUser')
    setUser(null)
  }

  const padding = {
    padding: 5
  }

  return (
    <div>

      <div>
        <Link style={padding} to="/">blogs</Link>
        {user ? <button onClick={handleLogout}>logout</button> : <Link stype={padding} to="/login">login</Link>}
      </div>

      <Routes>
        <Route path="/" element={<BlogList user={user} setUser={setUser} />} />
        <Route path="/login" element={<LoginForm setUser={setUser} />} />
      </Routes>

      {/* <Footer /> */}
    </div>
  )
}

export default App