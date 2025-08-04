import {
  Cell,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  Tooltip
} from 'recharts'

type DataPropsChart = {
  data: { name: string; value: number }[]
  twoColor?: boolean
}

export function PieChartCustom({ data, twoColor = false }: DataPropsChart) {
  const COLORS = twoColor
    ? ['#FF0816', '#00C49F']
    : ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899']
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsPieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
          fontSize={12}
          label={({ name, value }) =>
            `${name}: ${value.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL'
            })}`
          }
        >
          {data?.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </RechartsPieChart>
    </ResponsiveContainer>
  )
}
