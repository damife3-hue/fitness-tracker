import { Link } from "react-router-dom";
import "../App.css"
import PageHeader from "../components/pageHeader";
import Button from "../components/button";
import TextField from "../components/textField";
import LogsCard from "../components/logsCard";
import { useState } from "react";

export default function AddLog() {
  const [type, setType] = useState<"workout" | "meal">("workout");
  const [value, setValue] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"))

  return (
    <main className="signup app-page app-body" >
      <PageHeader
        title={<> Log <span>workout</span></>}
        backTo ={"/"}
      ></PageHeader>
      
      <div style={{display:"flex", flexDirection:"row", justifyContent:"space-between", gap:"16px"}}>
        <Button variant="selection" active={type === "workout"} onClick={() => setType("workout")} >
        Workout
        </Button>
        <Button variant="selection" active={type === "meal"} onClick={() => setType("meal")}>
          Meal
        </Button>
      </div>

      
      <form className="form-group" action="">
        <TextField
          id="value"
          label={type === "workout" ? "Minutes" : "Calories"}
          type="number"
          placeholder={type === "workout" ? "30" : "500"}
          value={value}
          onChange={setValue}
          inputClassName="log-input"
        />

        <TextField
          id="note"
          label="Note (Optional)"
          type="text"
          placeholder={type === "workout" ? "Upper body" : "Chicken and rice"}
          value={note}
          onChange={setNote}
        />

        <TextField
          id="date"
          label="Date"
          type="date"
          placeholder={type === "workout" ? "Upper body" : "Chicken and rice"}
          value={date}
          onChange={setDate}
        />
      </form>

      <Button>
        {type === "workout" ? "Save Workout" : "Save Meal"}
      </Button>

    
      <h2 style={{ marginBottom: "1px" }}>Recent Logs</h2>

      <LogsCard 
        title="Upper Body" 
        type="workout"
        figure={60}
      ></LogsCard>
      
      <LogsCard 
        title="Chicken and Rice" 
        type="meal"
        figure={500}
      ></LogsCard>
      
      <LogsCard 
          title="Leg day" 
          type="workout"
          figure={500}
        ></LogsCard>
      
      <Link to="/goal">Beans</Link>
    </main>
  );
}