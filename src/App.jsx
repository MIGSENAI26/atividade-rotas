import { BrowserRouter } from "react-router";
import "./App.css";
import Menu from "./componentes/Menu/Menu";

const App = () => {
  return(
    <div className="cointainer">
      <BrowserRouter>
        <Menu />
      </BrowserRouter>
    </div>
  )
}

export default App
