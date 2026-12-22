import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ReactNode } from "react";

interface KpiCardProps {
  title: string;
  value: number | string;
  footer: string;
  icon: ReactNode;
}



const KpiCard=({title,icon,footer,value}:KpiCardProps)=>{
    return(
        <>
        <Card className="w-full">
            <CardHeader>
                <div className="flex gap-2"> 
               {icon}
                 <CardTitle className="text-lg">{title}</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold">{value}</p>
            </CardContent>
            <CardFooter>
                <p className="text-gray-600">{footer}</p>
            </CardFooter>
        </Card>
        </>
    )
}

export default KpiCard;