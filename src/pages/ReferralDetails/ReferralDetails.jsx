import {useEffect, useState} from 'react'
import {Link, useParams} from 'react-router-dom'
import Cookies from 'js-cookie'

import Navbar from '../../components/Navbar/Navbar'

import './ReferralDetails.css'

const ReferralDetails = () => {
  const [details, setDetails] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isNotFound, setIsNotFound] = useState(false)

  const {id} = useParams()

  const getDetails = async () => {
  const jwtToken = Cookies.get('jwt_token')

  const url = `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`

  const options = {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${jwtToken}`,
    },
  }

  const response = await fetch(url, options)
  const data = await response.json()

  if (response.ok === true) {
    const responseData = data.data

    let referralData = null

    if (responseData.id) {
      referralData = responseData
    } else if (responseData.referrals) {
      referralData = responseData.referrals.find(
        eachItem => String(eachItem.id) === String(id),
      )
    }

    if (referralData) {
      setDetails(referralData)
    } else {
      setIsNotFound(true)
    }
  } else {
    setIsNotFound(true)
  }

  setIsLoading(false)
}

  useEffect(() => {
    getDetails()
  }, [id])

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

  if (isLoading) {
    return <p>Loading...</p>
  }

  if (isNotFound) {
    return (
      <div className="details-not-found">
        <h1>Referral not found</h1>

        <Link to="/" className="back-link" aria-label="Back to dashboard">
          Back to dashboard
        </Link>
      </div>
    )
  }

  return (
    <>
      <Navbar />

      <div className="details-container">
        <Link to="/" className="back-link" aria-label="Back to dashboard">
          ← Back to dashboard
        </Link>

        <h1 className="details-heading">
          Referral Details
        </h1>

        <p className="details-description">
          Full information for this referral partner.
        </p>

        <div className="details-card">
          <div className="details-top">
            <h1 className="partner-name">
              {details.name}
            </h1>

            <div className="service-badge">
              {details.serviceName}
            </div>
          </div>

          <dl className="details-list">
            <div className="detail-row">
              <dt className="detail-label">REFERRAL ID</dt>

              <dd className="detail-value">
                {details.id}
              </dd>
            </div>

            <div className="detail-row">
              <dt className="detail-label">NAME</dt>

              <dd className="detail-value">
                {details.name}
              </dd>
            </div>

            <div className="detail-row">
              <dt className="detail-label">
                SERVICE NAME
              </dt>

              <dd className="detail-value">
                {details.serviceName}
              </dd>
            </div>

            <div className="detail-row">
              <dt className="detail-label">DATE</dt>

              <dd className="detail-value">
                {formatDate(details.date)}
              </dd>
            </div>

            <div className="detail-row">
              <dt className="detail-label">PROFIT</dt>

              <dd className="detail-value">
                {formatProfit(details.profit)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  )
}

export default ReferralDetails
