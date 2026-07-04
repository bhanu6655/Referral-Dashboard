import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'

import Cookies from 'js-cookie'

import Login from './pages/Login/Login'
import Dashboard from './pages/Dashboard/Dashboard'
import ReferralDetails from './pages/ReferralDetails/ReferralDetails'
import NotFound from './pages/NotFound/NotFound'

const ProtectedRoute = ({children}) => {
  const jwtToken = Cookies.get('jwt_token')

  if (!jwtToken) {
    return <Navigate to="/login" />
  }

  return children
}

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/referral/:id"
        element={
          <ProtectedRoute>
            <ReferralDetails />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
)

export default App