import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import KpiCard from "@/components/common/KpiCard";



const Dashboard = () => {

  return (
    <div>
      <KpiCard></KpiCard>
    </div>
  )
};

export default Dashboard;
