
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { signIn } from '../../store/slices/authSlice'
import { useProfile } from '../../context/ProfileContext'
import { apiRequest } from '../../utils/api'

const SignIn = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { setProfile } = useProfile()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const BASE_URL = 'http://localhost:8000/api'
      // Django default login uses username, not email
      const res = await apiRequest({
        url: `${BASE_URL}/token/`,
        method: 'POST',
        data: { username: email, password }
      })
      // Optionally fetch user profile here
      const user = { name: email.split('@')[0], email }
      dispatch(signIn({ user, token: res.access }))
      setProfile(user)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-form">
      <h2>Sign in</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label className="small">Username</label>
          <input value={email} onChange={e => setEmail(e.target.value)} style={{width:'100%', padding:8}} />
        </div>
        <div style={{marginTop:8}}>
          <label className="small">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{width:'100%', padding:8}} />
        </div>
        {error && <div style={{color:'red', marginTop:8}}>{error}</div>}
        <div style={{marginTop:12}}>
          <button className="button">Sign in</button>
        </div>
      </form>
    </div>
  )
}

export default SignIn
