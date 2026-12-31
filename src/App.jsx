import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './layouts/Header'
import Hero from './layouts/Hero'
import GraphicDesign from './pages/GraphicDesign'
import EcommerceSEO from './pages/EcommerceSEO'
import ContentWrite from './pages/ContentWrite'
import WebsiteDesign from './pages/WebsiteDesign'
import InteriorDesign from './pages/InteriorDesign'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {/* হোম পেজ: এখানে এখন Hero সেকশন দেখাবে */}
        <Route path="/" element={<Hero />} />

        {/* ৫টি আলাদা Skill পেজের রাউট */}
        <Route path="/skills/graphic-design" element={<GraphicDesign />} />
        <Route path="/skills/ecommerce-seo" element={<EcommerceSEO />} />
        <Route path="/skills/content-write" element={<ContentWrite />} />
        <Route path="/skills/website-design" element={<WebsiteDesign />} />
        <Route path="/skills/interior-design" element={<InteriorDesign />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App