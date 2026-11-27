import "./App.css";
import { Calculator } from "./features/calculator/Calculator";

function App() {
  return (
    <main className="app-shell">
      <h1 className="sr-only">Calculator</h1>
      <Calculator />
    </main>
  );
}

export default App;
