"use client"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart" // Assuming you have these from `npx shadcn@latest add charts`

// --- Sample Data (Can be passed as props in a real app) ---
const chartData = [
  { month: "Jan 2025", quarterly: 38544, monthly: 34454 },
  { month: "Feb 2025", quarterly: 36000, monthly: 24000 },
  { month: "Mar 2025", quarterly: 32000, monthly: 43500 },
  { month: "Apr 2025", quarterly: 23545, monthly: 33443 },
  { month: "May 2025", quarterly: 30000, monthly: 43800 },
  { month: "Jun 2025", quarterly: 38000, monthly: 24200 },
  { month: "Jul 2025", quarterly: 32000, monthly: 33500 },
  { month: "Aug 2025", quarterly: 28000, monthly: 43000 },
  { month: "Sep 2025", quarterly: 23000, monthly: 33800 },
  { month: "Oct 2025", quarterly: 50944, monthly: 24500 },
]

// Y-axis tick values from the image, sorted numerically for Recharts
const yAxisTickValues = [8456,18334,28334, 38544, 50944, 60548, 70486, 80158]

const quarterLabels = ["Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025", "Q1 2026"]
// --- End Sample Data ---

// Chart configuration for colors and labels (used by Shadcn's ChartTooltip, etc.)
const chartConfig = {
  quarterly: {
    label: "Quarterly",
    color: "#a7b8fb", // Light blue color from the image
  },
  monthly: {
    label: "Monthly",
    color: "#ffc0cb", // Light pink color from the image
  },
} satisfies ChartConfig // `satisfies ChartConfig` provides type checking

// Helper to format currency as seen in the image (€XX,XXX)
const formatCurrency = (value: number) => {
  return `€${new Intl.NumberFormat("en-GB").format(value)}`
}

export function OpenAmountChart() {
  return (
    <Card className="w-full mx-auto rounded-3xl shadow-lg overflow-hidden bg-gray-50">
      <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4 px-6">
        <CardTitle className="text-xl font-bold text-[#0f2a4a]">Open Amount</CardTitle>
        {/* Custom Legend */}
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: "#a7b8fb" }} />
            {chartConfig.quarterly.label}
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: "#ffc0cb" }} />
            {chartConfig.monthly.label}
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-2 pt-4 pb-0 bg-gradient-to-br from-slate-50/30 to-white">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
              top: 5,
              bottom: 0,
            }}
          >
            <CartesianGrid vertical={true} horizontal={true} strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => {
                return value
              }}
              style={{ fontSize: "0.75rem", fill: "#888888" }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              ticks={yAxisTickValues}
              tickFormatter={(value) => formatCurrency(value)}
              width={70}
              domain={["dataMin - 5000", "dataMax + 5000"]}
              tickCount={7}
              style={{ fontSize: "0.75rem", fill: "#888888" }}
            />
            <ChartTooltip cursor={true} content={<ChartTooltipContent indicator="dot" />} />
            <defs>
              <linearGradient id="fillQuarterly" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a7b8fb" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#a7b8fb" stopOpacity={0.2} />
              </linearGradient>
              <linearGradient id="fillMonthly" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffc0cb" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#ffc0cb" stopOpacity={0.2} />
              </linearGradient>
            </defs>
            <Area
              dataKey="monthly"
              type="natural"
              fill="url(#fillMonthly)"
              stroke="#ffc0cb"
              strokeWidth={1}
              stackId="1"
            />
            <Area
              dataKey="quarterly"
              type="natural"
              fill="url(#fillQuarterly)"
              stroke="#a7b8fb"
              strokeWidth={1}
              stackId="1"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-3 pb-5 px-10 text-xs text-muted-foreground">
        {quarterLabels.map((label) => (
          <div key={label} className="flex-1 text-center font-medium">
            {label}
          </div>
        ))}
      </CardFooter>
    </Card>
  )
}
