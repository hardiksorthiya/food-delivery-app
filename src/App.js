import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// ccomponents
import Header from './component/Header';
// pages
import Home from './pages/home/Index';
// main css
import './assets/css/style.css';

function App() {
  return (
    <BrowserRouter basename="/">
    {/* <BrowserRouter> */}
     <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
