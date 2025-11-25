 import Card from "../src/components/Card";

 export default function Dashboard() {
        return(
            <div className="p-6 grid grid-cols-3 gap-6">
                <Card title="Usuarios totales" value="34"/>
                <Card title="Activos" value="27"/>
                <Card title="Nuevos" value="3"/>
            </div>
        )
 }