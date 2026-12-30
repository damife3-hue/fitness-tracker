import { Link } from "react-router-dom";
import "../App.css"
import PageHeader from "../components/pageHeader";

export default function AddLog() {
  return (
    <main className="signup app-page" >
      <PageHeader
        title={<> Fish <span>Rice</span></>}
        backTo ={"/"}
      ></PageHeader>
      <h1>Add Log</h1>
      <p>Coming soon.</p>
      <Link to="/goal">Beans</Link>
    </main>
  );
}