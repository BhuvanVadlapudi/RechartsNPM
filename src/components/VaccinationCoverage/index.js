// Write your code here
import {Component} from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
} from 'recharts'
import './index.css'

const VaccinationCoverage = props => {
  const {vaccData} = props
  const vaccinationData = vaccData.map(eachData => ({
    vaccineDate: eachData.vaccine_date,
    dose1: eachData.dose_1,
    dose2: eachData.dose_2,
  }))
  console.log(vaccinationData)
  const dataFormatter = number => {
    if (number > 1000) {
      return `${(number / 1000).toString()}k`
    } else {
      return number
    }
  }
  return (
    <div className="statistic-graph-container">
      <h1 className="graph-title">Vaccination Coverage</h1>
      <ResponsiveContainer
        className="statistic-graph"
        width="100%"
        height={400}
      >
        <BarChart data={vaccinationData} width="100%" height={300}>
          <XAxis
            dataKey="vaccineDate"
            tick={{
              stroke: 'gray',
              strokeWidth: 1,
            }}
          />
          <YAxis
            tickFormatter={dataFormatter}
            tick={{
              stroke: 'gray',
              strokeWidth: 1,
            }}
          />
          <Legend />
          <Bar dataKey="dose1" name="Dose 1" fill="#5a8dee" barSize="20%" />
          <Bar dataKey="dose2" name="Dose 2" fill="#f54394" barSize="20%" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default VaccinationCoverage
