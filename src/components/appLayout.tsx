import { Outlet } from "react-router-dom";
import BottomNav from "./bottomNav";

// Wraps every logged-in page. The page itself appears where <Outlet /> is.
export default function AppLayout() {
  return (
    <>
      <Outlet />
      <BottomNav />
    </>
  );
}
