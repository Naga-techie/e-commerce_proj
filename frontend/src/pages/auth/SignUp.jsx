
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { signIn } from '../../store/slices/authSlice'
import { useProfile } from '../../context/ProfileContext'
import { apiRequest } from '../../utils/api'

const SignUp = () => {

  const [name, setName] = useState('')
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
      // Register user
      await apiRequest({
        url: `${BASE_URL}/register/`,
        method: 'POST',
        data: {
          username: email,
          email,
          password,
        }
      })
      // Auto-login after registration
      const res = await apiRequest({
        url: `${BASE_URL}/token/`,
        method: 'POST',
        data: {
          username: email,
          password,
        }
      })
      const user = { name: name || email.split('@')[0], email }
      dispatch(signIn({ user, token: res.access }))
      setProfile(user)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-form">
      <h2>Create account</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label className="small">Name</label>
          <input value={name} onChange={e => setName(e.target.value)} style={{width:'100%', padding:8}} />
        </div>
        <div style={{marginTop:8}}>
          <label className="small">Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} style={{width:'100%', padding:8}} />
        </div>
        <div style={{marginTop:8}}>
          <label className="small">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{width:'100%', padding:8}} />
        </div>
        {error && <div style={{color:'red', marginTop:8}}>{error}</div>}
        <div style={{marginTop:12}}>
          <button className="button">Sign up</button>
        </div>
      </form>
    </div>
  )
}

export default SignUp
