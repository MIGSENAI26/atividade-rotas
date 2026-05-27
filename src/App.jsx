import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Erro from "./paginas/Erro/Erro";
import JurassicWorld from "./paginas/JurassicWorld/JurassicWorld";
import Paleontologia from "./paginas/Paleontologia/Paleontologia";
import SenhorDNA from "./paginas/SenhorDNA/SenhorDNA";
import PaginaPadrao from "./componentes/PaginaPadrao/PaginaPadrao";

const App = () => {
  return(
    <div className="cointainer">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PaginaPadrao />}>
            <Route index element={<JurassicWorld />}/>
            <Route path="/paleontologia" element={<Paleontologia />}/>
            <Route path="/senhordna" element={<SenhorDNA />}/>
          </Route>
          <Route path="*" element={<Erro />}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
