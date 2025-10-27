import { useState } from "react";
import "./App.css";
import "./index.css";
import Card from "./Component/Card"; // components با s

function App() {
  return (
    <div>
      <div className="flex flex-col justify-center items-center h-screen">
        {" "}
        {/* h-full به h-screen تغییر کرد */}
        <h2 className="text-[20px] text-[#c59d5f] mb-8">General Question</h2>
        <Card title="Do you accept all major credit cards?" />
        <Card title="Do you suppport local farmers?" />
        <Card title="Ddo you use organic ingredients?" />
      </div>
    </div>
  );
}

export default App;
