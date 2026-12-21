import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Area, AreaChart, ResponsiveContainer } from "recharts";



const Dashboard = () => {

  return (
    <div>
      <ChartContainer config={{ type: "line", data: { labels: ["Jan", "Feb", "Mar", "Apr", "May"], datasets: [{ label: "Sales", data: [10, 20, 15, 30, 25], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)" }] } } as ChartConfig}>
        <ChartLegend>
          <ChartLegendContent />
        </ChartLegend>
        
      </ChartContainer>
    </div>
  )
};

export default Dashboard;
