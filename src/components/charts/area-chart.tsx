"use client"

import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface AreaChartProps {
  data: Record<string, unknown>[]
  dataKey: string
  xAxisKey?: string
  color?: string
  height?: number
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { value: number }[]
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg border border-white/10 bg-[#1E293B] px-3 py-2 shadow-xl">
      <p className="mb-1 text-xs text-[#94A3B8]">{label}</p>
      <p className="text-sm font-semibold text-[#F1F5F9]">
        {typeof payload[0].value === "number"
          ? payload[0].value.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0,
            })
          : payload[0].value}
      </p>
    </div>
  )
}

export function AreaChartComponent({
  data,
  dataKey,
  xAxisKey = "name",
  color = "#10B981",
  height = 350,
}: AreaChartProps) {
  const gradientId = `gradient-${dataKey}`

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsAreaChart
        data={data}
        margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(255, 255, 255, 0.06)"
          vertical={false}
        />
        <XAxis
          dataKey={xAxisKey}
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          dy={8}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          tickFormatter={(value: number) =>
            `$${(value / 1000).toFixed(0)}k`
          }
        />
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ stroke: "rgba(255,255,255,0.1)" }}
        />
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          dot={false}
          activeDot={{
            r: 5,
            fill: color,
            stroke: "#0B0F19",
            strokeWidth: 2,
          }}
        />
      </RechartsAreaChart>
    </ResponsiveContainer>
  )
}
