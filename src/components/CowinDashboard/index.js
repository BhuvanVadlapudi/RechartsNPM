// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './index.css'
import VaccinationCoverage from '../VaccinationCoverage'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationByAge from '../VaccinationByAge'

const APIStatus = {
  intial: 'INITIAL',
  inprogress: 'INPROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class CowinDashboard extends Component {
  state = {
    currentAPIStatus: APIStatus.intial,
    currentData: '',
  }

  dashboardDisplay = () => {
    const {currentData} = this.state
    console.log(currentData)
    return (
      <div className="dashboard-display">
        <VaccinationCoverage vaccData={currentData.last7DaysVaccination} />
        <VaccinationByGender vaccData={currentData.vaccinationByGender} />
        <VaccinationByAge vaccData={currentData.vaccinationByAge} />
      </div>
    )
  }

  getData = async () => {
    this.setState({
      currentAPIStatus: APIStatus.inprogress,
    })
    console.log('Inprogress....')
    try {
      const url = 'https://apis.ccbp.in/covid-vaccination-data'
      const options = {
        method: 'GET',
      }
      const response = await fetch(url, options)
      console.log(response)
      if (response.ok) {
        const data = await response.json()
        const fetchedData = {
          last7DaysVaccination: data.last_7_days_vaccination,
          vaccinationByAge: data.vaccination_by_age,
          vaccinationByGender: data.vaccination_by_gender,
        }
        console.log('Success...')
        this.setState({
          currentAPIStatus: APIStatus.success,
          currentData: fetchedData,
        })
      } else {
        console.log('Failue..')
        this.setState({
          currentAPIStatus: APIStatus.failure,
        })
      }
    } catch (error) {
      console.log('Failed with Error')
      this.setState({
        currentAPIStatus: APIStatus.failure,
      })
    }
  }

  componentDidMount() {
    this.getData()
  }

  renderFailedCall = () => {
    return (
      <div className="failure-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
          alt="failure view"
          className="failure-view-img"
        />
        <h1>Something Went Wrong</h1>
      </div>
    )
  }

  renderLoader = () => {
    return (
      <div data-testid="loader">
        <Loader
          type="ThreeDots"
          color="#ffffff"
          height={80}
          width={80}
        ></Loader>
      </div>
    )
  }

  renderDashboard = () => {
    const {currentAPIStatus} = this.state

    switch (currentAPIStatus) {
      case APIStatus.inprogress:
        return this.renderLoader()
      case APIStatus.success:
        return this.dashboardDisplay()
      case APIStatus.failure:
        return this.renderFailedCall()
    }
  }

  render() {
    return (
      <div className="main-dashboard">
        <div className="logo-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
            alt="website logo"
            className="logo"
          />
          <h1 className="logo-name">Co-WIN</h1>
        </div>
        <h1 className="dashboard-heading">CoWIN Vaccination in India</h1>
        <div className="dashboard-display-container">
          {this.renderDashboard()}
        </div>
      </div>
    )
  }
}

export default CowinDashboard
