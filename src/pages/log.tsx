import { Link } from "react-router-dom";
import "../App.css"
import PageHeader from "../components/pageHeader";
import Button from "../components/button";
import { useState } from "react";

export default function AddLog() {
  const [type, setType] = useState<"workout" | "meal">("workout");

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

      
      
      <h1>Add Log</h1>
      
      <p>Coming soon.</p>
      
      <Link to="/goal">Beans</Link>
    </main>
  );
}