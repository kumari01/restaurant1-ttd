import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import PopularDishes from './components/PopularDishes'
import MenuSection from './components/MenuSection'
import GallerySection from './components/GallerySection'
import ReviewsSection from './components/ReviewsSection'
import LocationSection from './components/LocationSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative w-full min-h-screen bg-[#1F1F1F]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <PopularDishes />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <LocationSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
