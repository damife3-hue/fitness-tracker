import { LuTrash } from "react-icons/lu";
import { ImSpoonKnife } from "react-icons/im";
import { CiDumbbell } from "react-icons/ci";

type logsCardProps = {
    title: string;
    type: "workout" | "meal";
    figure: number;
}

export default function LogsCard({title, type, figure} : logsCardProps) {
    const unitTypes = ["min", "kcal"]
    const unit = type === "workout" ? unitTypes[0] : unitTypes[1]
    const Icon = type === "workout" ? CiDumbbell : ImSpoonKnife;
    return (
        <main className="logs">     
            <div style={{display: "flex", alignItems: "center", gap: "20px"}}>
                <Icon className="logs-icon" color={type === "workout" ? "blue" : "green"} /> 
                <div className="" aria-label="Logs">
                    <h2 className="panel-title">{title}</h2>
                    <p className="panel-detail"> {figure} {unit} <span>· Today </span></p>
                </div>
            </div>
            <button
                type="button"
                style={{background: "none", border: "none", padding: "8px", cursor: "pointer"}}
            ><LuTrash style={{fontSize: "20px"}}/>
            </button>
            
        </main>
    )
}