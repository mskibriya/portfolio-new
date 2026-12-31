import { Link } from 'react-router-dom'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/Image'
import logo from '../assets/logo.png'

const Header = () => {
  return (
    <header className="bg-[#243049] py-4 relative z-50">
      <Container>
        <Flex className="justify-between items-center">
          {/* logo */}
          <Link to="/">
            <Image
              imgSrc={logo}
              imgAlt="Al-Amin Logo"
              className="w-[120px] h-[36px] object-contain"
            />
          </Link>

          {/* 2. Menu */}
          <nav className="w-[522px] h-[38px] flex items-center">
            <ul className="w-full flex items-center justify-between text-white text-[15px] font-medium">
              <li>
                <Link to="/" className="hover:text-green-400 transition">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-green-400 transition">About</Link>
              </li>

              {/* Skills Dropdown */}
              <li className="relative group py-2 cursor-pointer">
                <span className="hover:text-green-400 transition flex items-center gap-1">
                  Skills <span className="text-xs">▼</span>
                </span>

                <ul className="absolute left-0 top-full hidden group-hover:block w-52 bg-[#1a2234] border border-slate-700 rounded-lg shadow-xl py-2 z-50">
                  <li>
                    <Link to="/skills/graphic-design" className="block px-4 py-2 text-sm text-white hover:bg-green-500 hover:text-black transition">
                      Graphic Design
                    </Link>
                  </li>
                  <li>
                    <Link to="/skills/ecommerce-seo" className="block px-4 py-2 text-sm text-white hover:bg-green-500 hover:text-black transition">
                      E-commerce SEO
                    </Link>
                  </li>
                  <li>
                    <Link to="/skills/content-write" className="block px-4 py-2 text-sm text-white hover:bg-green-500 hover:text-black transition">
                      Content Write
                    </Link>
                  </li>
                  <li>
                    <Link to="/skills/website-design" className="block px-4 py-2 text-sm text-white hover:bg-green-500 hover:text-black transition">
                      Website Design
                    </Link>
                  </li>
                  <li>
                    <Link to="/skills/interior-design" className="block px-4 py-2 text-sm text-white hover:bg-green-500 hover:text-black transition">
                      Interior Design
                    </Link>
                  </li>
                </ul>
              </li>

              <li>
                <Link to="/projects" className="hover:text-green-400 transition">Projects</Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-green-400 transition">Experience</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-green-400 transition">Contact</Link>
              </li>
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