import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import Navbar from '../../components/Navbar/Navbar'
import {useNavigate} from 'react-router-dom'

import {
  FaDollarSign,
  FaWallet,
  FaLink,
  FaHourglassHalf,
  FaPercentage,
  FaCoins,
  FaUsers,
  FaArrowRight,
} from 'react-icons/fa'
import './Dashboard.css'

const Dashboard = () => {
  const navigate = useNavigate()

  const [dashboardData, setDashboardData] = useState(null)
  const [referralsList, setReferralsList] = useState([])

  const [searchInput, setSearchInput] = useState('')
  const [sortBy, setSortBy] = useState('desc')

  const [currentPage, setCurrentPage] = useState(1)

  const [isLoading, setIsLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  const itemsPerPage = 10

  useEffect(() => {
    getDashboardData()
  }, [searchInput, sortBy])

  const getDashboardData = async () => {
    setIsLoading(true)

    const jwtToken = Cookies.get('jwt_token')

    let url =
      'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

    const queryParams = []

    if (searchInput !== '') {
      queryParams.push(`search=${searchInput}`)
    }

    if (sortBy !== '') {
      queryParams.push(`sort=${sortBy}`)
    }

    if (queryParams.length > 0) {
      url = `${url}?${queryParams.join('&')}`
    }

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      setDashboardData(data.data)

      setReferralsList(data.data.referrals || [])

      setIsLoading(false)
    } else {
      setErrorMsg(data.message || 'Something went wrong')
      setIsLoading(false)
    }
  }

  const onClickCopy = text => {
    navigator.clipboard.writeText(text)
  }

  const totalPages = Math.ceil(
    referralsList.length / itemsPerPage,
  )

  const startIndex = (currentPage - 1) * itemsPerPage

  const endIndex = startIndex + itemsPerPage

  const currentItems = referralsList.slice(
    startIndex,
    endIndex,
  )

  const renderOverviewCards = () => {
  const {metrics} = dashboardData

  const iconsList = [
    <FaDollarSign />,
    <FaWallet />,
    <FaLink />,
    <FaHourglassHalf />,
    <FaPercentage />,
    <FaCoins />,
    <FaUsers />,
    <FaArrowRight />,
  ]

  return (
    <div className="overview-grid">
      {metrics.map((eachItem, index) => (
        <div className="overview-card" key={eachItem.id}>
          <div className="overview-icon">
            {iconsList[index]}
          </div>

          <h1 className="overview-value">
            {eachItem.value}
          </h1>

          <p className="overview-label">
            {eachItem.label}
          </p>
        </div>
      ))}
    </div>
  )
}

  const renderServiceSummary = () => {
    const {serviceSummary} = dashboardData

    return (
      <div className="service-grid">
        <div className="service-card">
          <p className="service-label">SERVICE</p>

          <h1 className="service-value service-blue">
            {serviceSummary.service}
          </h1>
        </div>

        <div className="service-card">
          <p className="service-label">YOUR REFERRALS</p>

          <h1 className="service-value">
            {serviceSummary.yourReferrals}
          </h1>
        </div>

        <div className="service-card">
          <p className="service-label">ACTIVE REFERRALS</p>

          <h1 className="service-value">
            {serviceSummary.activeReferrals}
          </h1>
        </div>

        <div className="service-card">
          <p className="service-label">TOTAL REF. EARNINGS</p>

          <h1 className="service-value">
            {serviceSummary.totalRefEarnings}
          </h1>
        </div>
      </div>
    )
  }

  const renderReferralSection = () => {
    const {referral} = dashboardData

    return (
      <div className="share-container">
        <div className="share-field">
          <p className="share-label">YOUR REFERRAL LINK</p>

          <div className="share-input-container">
            <input
              type="text"
              value={referral.link}
              readOnly
              className="share-input"
            />

            <button
              type="button"
              className="copy-btn"
              onClick={() => onClickCopy(referral.link)}
            >
              Copy
            </button>
          </div>
        </div>

        <div className="share-field">
          <p className="share-label">YOUR REFERRAL CODE</p>

          <div className="share-input-container">
            <input
              type="text"
              value={referral.code}
              readOnly
              className="share-input"
            />

            <button
              type="button"
              className="copy-btn"
              onClick={() => onClickCopy(referral.code)}
            >
              Copy
            </button>
          </div>
        </div>
      </div>
    )
  }

  const formatDate = date => {
    return date.replaceAll('-', '/')
  }

  const formatProfit = amount => {
    return amount.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    })
  }

  const renderTable = () => (
    <>
      <div className="table-top-section">
        <div className="search-container">
          <p className="search-text">Search</p>

          <input
            type="search"
            placeholder="Name or service..."
            className="search-input"
            aria-label="Search referrals"
            value={searchInput}
            onChange={e => {
              setSearchInput(e.target.value)
              setCurrentPage(1)
            }}
          />
        </div>

        <div className="sort-container">
          <label className="sort-label" htmlFor="sort">
            Sort by date
          </label>

          <select
            id="sort"
            className="sort-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="referral-table">
          <thead>
            <tr>
              <th>NAME</th>
              <th>SERVICE</th>
              <th>DATE</th>
              <th>PROFIT</th>
            </tr>
          </thead>

          <tbody>
            {currentItems.length === 0 ? (
                <tr>
                <td
                    colSpan="4"
                    className="empty-text"
                >
                    No matching entries
                </td>
                </tr>
            ) : (
                currentItems.map(eachItem => (
                <tr
                    key={eachItem.id}
                    className="table-row"
                    onClick={() =>
                    navigate(`/referral/${eachItem.id}`)
                    }
                >
                    <td>{eachItem.name}</td>

                    <td>{eachItem.serviceName}</td>

                    <td>{formatDate(eachItem.date)}</td>

                    <td className="profit-text">
                    {formatProfit(eachItem.profit)}
                    </td>
                </tr>
                ))
            )}
            </tbody>
        </table>
      </div>

      <div className="pagination-section">
        <p className="entries-text">
          Showing {startIndex + 1}–
          {Math.min(endIndex, referralsList.length)} of{' '}
          {referralsList.length} entries
        </p>

        <div className="pagination-buttons">
          <button
            type="button"
            className="page-btn"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage(prev => prev - 1)
            }
          >
            Previous
          </button>

          {[...Array(totalPages)].map((eachItem, index) => (
            <button
              type="button"
              key={index}
              className={
                currentPage === index + 1
                  ? 'active-page-btn'
                  : 'page-number-btn'
              }
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            type="button"
            className="page-btn"
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage(prev => prev + 1)
            }
          >
            Next
          </button>
        </div>
      </div>
    </>
  )

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1 className="dashboard-heading">
          Referral Dashboard
        </h1>

        <p className="dashboard-description">
          Track your referrals, earnings, and partner
          activity in one place.
        </p>

        {isLoading && (
          <p className="loading-text">Loading...</p>
        )}

        {errorMsg !== '' && (
          <p className="error-text" role="alert">{errorMsg}</p>
        )}

        {dashboardData && (
          <>
            <div className="dashboard-section" role="region" aria-label="Overview metrics">
              <h1 className="section-title">Overview</h1>

              {renderOverviewCards()}
            </div>

            <div className="dashboard-section" aria-label="Service summary">
              <h1 className="section-title">
                Service summary
              </h1>

              {renderServiceSummary()}
            </div>

            <div className="dashboard-section" aria-label="Share referral">
              <h1 className="section-title">
                Refer friends and earn more
              </h1>

              {renderReferralSection()}
            </div>

            <div className="dashboard-section">
              <h1 className="section-title">
                All referrals
              </h1>

              {renderTable()}
            </div>

            <footer className="footer-section">
              <div>
                <h1 className="footer-logo">
                  Go Business
                </h1>

                <p className="copyright-text">
                  © 2024 Go Business
                </p>
              </div>

              <nav className="footer-links" aria-label="Footer">
                <a href="#">About</a>

                <a href="#">Privacy</a>
              </nav>
            </footer>
          </>
        )}
      </div>
    </>
  )
}

export default Dashboard
