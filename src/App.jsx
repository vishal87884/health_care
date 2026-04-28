import { useState } from "react";
import "./App.css";
import MinimalistHeader from "./component/MinimalistHeader";
import WellnessDashboard from "./component/WellnessDashboard";
function App() {
  return (
    <>
      <MinimalistHeader />
      <WellnessDashboard />
    </>
  );
}

export default App;
