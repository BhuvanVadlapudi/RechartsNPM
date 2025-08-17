// Write your code here
import {PieChart, Pie, Legend, Cell, ResponsiveContainer} from 'recharts'
import './index.css'

const VaccinationByGender = props => {
  const {vaccData} = props
  console.log(vaccData)
  const COLORS = ['#f54394', '#5a8dee', '#2cc6c6']
  return (
    <div className="statistic-graph-container">
      <h1 className="graph-title">Vaccination by gender</h1>
      <ResponsiveContainer
        className="statistic-graph"
        width="100%"
        height={400}
      >
        <PieChart>
          <Pie
            data={vaccData}
            dataKey="count"
            nameKey="gender"
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius="50%"
            outerRadius="100%"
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

export default VaccinationByGender
