import Banner from './componentes/Banner';
import Navbar from './componentes/Navbar';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './componentes/secciones/Home';
import About from './componentes/secciones/About';
import Spells from './componentes/Spells';
import Characters from './componentes/Characters';
import Login from './componentes/Login';
import Cursos from './componentes/secciones/Cursos';

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <BrowserRouter>
        <Navbar />
        <Banner />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/spells' element={<Spells />} />
          <Route path='/cursos' element={<Cursos />} />
          <Route path='/characters' element={<Characters />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;