import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import type { OcupacaoQuadra } from '@/types'

interface OccupancyChartProps {
  data: OcupacaoQuadra[]
}

export function OccupancyChart({ data }: OccupancyChartProps) {
  return (
    <div className="flex items-center gap-6">
      <ResponsiveContainer width="50%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="valor"
          >
            {data.map((entry) => (
              <Cell key={entry.nome} fill={entry.cor} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#0a1128',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#F8FAFC',
            }}
            formatter={(value) => [`${Number(value)}%`, 'Ocupação']}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex-1 space-y-2.5">
        {data.map((item) => (
          <div key={item.nome} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.cor }} />
              <span className="text-muted-foreground">{item.nome}</span>
            </div>
            <span className="font-medium text-foreground">{item.valor}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
