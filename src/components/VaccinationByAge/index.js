// Write your code here
// Write your code here
import {PieChart, Pie, Legend, Cell, ResponsiveContainer} from 'recharts'
import './index.css'

const VaccinationByAge = props => {
  const {vaccData} = props
  console.log(vaccData)
  const COLORS = ['#2d87bb', '#a3df9f', '#64c2a6']
  return (
    <div className="statistic-graph-container">
      <h1 className="graph-title">Vaccination by age</h1>
      <ResponsiveContainer
        className="statistic-graph"
        width="100%"
        height={400}
      >
        <PieChart>
          <Pie
            data={vaccData}
            dataKey="count"
            nameKey="age"
            cx="50%"
            cy="50%"
            outerRadius="80%"
          >
            {vaccData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Legend
            iconType="circle"
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default VaccinationByAge
