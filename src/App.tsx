import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { MenuBar } from './Components/MenuBar/MenuBar';
import { Home } from './Views/Home/Home';
import { Project } from './Views/Project/Project';
import { PortfolioProvider } from './Context/Store';

function App() {

  return (
    <div className="App">
      <PortfolioProvider>
        <BrowserRouter>
          <MenuBar />
          <Routes>
            <Route path='/' Component={Home} />
            <Route path='project/:slug' Component={Project} />
          </Routes>
        </BrowserRouter>
      </PortfolioProvider>
    </div>
  );
}

export default App;
