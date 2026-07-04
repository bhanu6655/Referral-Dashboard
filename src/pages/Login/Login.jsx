import {useState} from 'react'
import {useNavigate, Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './Login.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken) {
    return <Navigate to="/" />
  }

  const onSubmitForm = async e => {
    e.preventDefault()

    const userDetails = {
      email,
      password,
    }

    const url =
      'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin'

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      Cookies.set('jwt_token', data.data.token, {
        expires: 7,
      })

      navigate('/')
    } else {
      setErrorMsg(data.message)
    }
  }

  return (
    <div className="login-bg-container">
      <div className="login-card">
        <h1 className="login-logo">Go Business</h1>

        <p className="login-subtitle">
          Sign in to open your referral dashboard.
        </p>

        <form className="login-form" onSubmit={onSubmitForm}>
          <label className="login-label" htmlFor="email">
            Email
          </label>

          <input
            id="email"
            type="email"
            className="login-input"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label className="login-label" htmlFor="password">
            Password
          </label>

          <input
            id="password"
            type="password"
            className="login-input"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button type="submit" className="login-button">
            Sign in
          </button>

          {errorMsg && <p className="error-message">{errorMsg}</p>}
        </form>
      </div>
    </div>
  )
}

export default Login
