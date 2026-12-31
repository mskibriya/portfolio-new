import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/Image'
import logo from '../assets/logo.png'

const Header = () => {
  return (
    <header className="bg-[#243049] py-4">
      <Container>
        <Flex className="justify-between items-center">
          {/* logo */}
          <Image
            imgSrc={logo}
            imgAlt="Al-Amin Logo"
            className="w-[120px] h-[36px] object-contain"
          />

          {/* ২. Menu */}
          <nav className="w-[522px] h-[38px] flex items-center">
            <ul className="w-full flex items-center justify-between text-white text-[15px] font-medium">
              <li className="cursor-pointer hover:text-green-400 transition">Home</li>
              <li className="cursor-pointer hover:text-green-400 transition">About</li>
              <li className="cursor-pointer hover:text-green-400 transition">Skills</li>
              <li className="cursor-pointer hover:text-green-400 transition">Projects</li>
              <li className="cursor-pointer hover:text-green-400 transition">Experience</li>
              <li className="cursor-pointer hover:text-green-400 transition">Contact</li>
            </ul>
          </nav>

          {/* Button */}
          <button className="border border-slate-500 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-500 hover:border-green-500 hover:text-black transition cursor-pointer">
            Download CV
          </button>
        </Flex>
      </Container>
    </header>
  )
}

export default Header