"use client"

import { Bar } from "react-chartjs-2"
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js"

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
)

export default function DashboardChart({stats}){

const data = {
labels:["Products","Total Leads","New Leads","Contacted"],
datasets:[
{
label:"Dashboard Analytics",
data:[
stats.products,
stats.inquiries,
stats.newLeads,
stats.contacted
],
backgroundColor:[
"#3B82F6",
"#22C55E",
"#FACC15",
"#A855F7"
]
}
]
}

return(

<div className="bg-white p-6 rounded shadow mt-10">

<h2 className="text-xl font-bold mb-4">
Analytics
</h2>

<Bar data={data} />

</div>

)

}