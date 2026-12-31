import Container from '../components/Container'
import Flex from '../components/Flex'
import Button from '../components/Button'

const Hero = () => {
  return (
    <section className="bg-[#1a2234] py-20 lg:py-28 min-h-[calc(100vh-72px)] flex items-center text-white">
      <Container>
        <Flex className="flex-col lg:flex-row justify-between items-center gap-12">
          
          {/* Left Side: Hero Copy */}
          <div className="w-full lg:w-[55%]">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e2d2d] border border-green-500/30 text-green-400 text-xs sm:text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
              Available for freelance &amp; full-time roles
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.15] tracking-tight">
              Hi, I'm Kibriya.
              <br />
              I build full-stack
              <br />
              <span className="text-green-400">MERN</span> web apps.
            </h1>

            {/* Intro Paragraph */}
            <p className="mt-6 text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Full-Stack Developer crafting fast, scalable and beautiful products
              with MongoDB, Express.js, React & Node.js — from pixel-perfect
              UI to secure REST/GraphQL APIs and cloud deployment.
            </p>

            {/* CTAs (Buttons) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                text="View My Work →"
                className="bg-green-500 text-black font-semibold px-6 py-3 rounded-lg hover:bg-green-400"
              />
              <Button
                text="Let's Talk"
                className="border border-slate-500 text-white font-semibold px-6 py-3 rounded-lg hover:border-green-400 hover:text-green-400"
              />
            </div>

            {/* Social Links */}
            <div className="mt-10 flex items-center gap-4">
              <span className="text-slate-400 text-sm">Find me on</span>
              <div className="flex items-center gap-3">
                {/* GitHub */}
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-[#243049] border border-slate-600/50 flex items-center justify-center text-slate-300 hover:border-green-400 hover:text-green-400 transition"
                  aria-label="GitHub"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-[#243049] border border-slate-600/50 flex items-center justify-center text-slate-300 hover:border-green-400 hover:text-green-400 transition"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.64h.05c.53-1 1.83-2.05 3.77-2.05C21.6 8.59 22 11.15 22 14.5V21h-4v-5.7c0-1.36-.03-3.11-1.9-3.11-1.9 0-2.19 1.48-2.19 3.01V21h-4V9z" />
                  </svg>
                </a>
                {/* X / Twitter */}
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-[#243049] border border-slate-600/50 flex items-center justify-center text-slate-300 hover:border-green-400 hover:text-green-400 transition"
                  aria-label="X"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                {/* Email */}
                <a
                  href="mailto:youremail@example.com"
                  className="w-9 h-9 rounded-lg bg-[#243049] border border-slate-600/50 flex items-center justify-center text-slate-300 hover:border-green-400 hover:text-green-400 transition"
                  aria-label="Email"
                >
                  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: developer.js Code Card */}
          <div className="w-full lg:w-[42%] relative">
            <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
              {/* Top Window Bar */}
              <div className="flex items-center gap-2 px-5 py-3.5 bg-[#1e293b]/70 border-b border-slate-700/60">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="ml-3 text-xs text-slate-400 font-mono">developer.js</span>
              </div>

              {/* Code Content */}
              <div className="p-6 font-mono text-xs sm:text-sm leading-7 overflow-x-auto">
                <div>
                  <span className="text-slate-500 mr-4 select-none">1</span>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-blue-300">developer</span>{' '}
                  <span className="text-slate-300">= &#123;</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-4 select-none">2</span>
                  <span className="ml-4 text-slate-300">name:</span>{' '}
                  <span className="text-green-400">Kibriya</span>
                  <span className="text-slate-300">,</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-4 select-none">3</span>
                  <span className="ml-4 text-slate-300">role:</span>{' '}
                  <span className="text-green-400">'Full-Stack MERN Dev'</span>
                  <span className="text-slate-300">,</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-4 select-none">4</span>
                  <span className="ml-4 text-slate-300">stack: [</span>
                  <span className="text-green-400">&apos;MongoDB&apos;</span>
                  <span className="text-slate-300">, </span>
                  <span className="text-green-400">&apos;Express&apos;</span>
                  <span className="text-slate-300">,</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-4 select-none">5</span>
                  <span className="ml-16 text-green-400">&apos;React&apos;</span>
                  <span className="text-slate-300">, </span>
                  <span className="text-green-400">&apos;Node.js&apos;</span>
                  <span className="text-slate-300">],</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-4 select-none">6</span>
                  <span className="ml-4 text-slate-300">loves:</span>{' '}
                  <span className="text-green-400">&apos;clean code &amp; coffee&apos;</span>
                  <span className="text-slate-300">,</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-4 select-none">7</span>
                  <span className="ml-4 text-slate-300">hire: () =&gt;</span>{' '}
                  <span className="text-blue-400">true</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-4 select-none">8</span>
                  <span className="text-slate-300">&#125;;</span>
                </div>
              </div>
            </div>

            {/* Bottom Right Badge: 99 Lighthouse */}
            <div className="absolute -bottom-5 right-4 sm:right-6 bg-[#1e293b] border border-slate-600/70 px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
              <span className="text-yellow-400">⚡</span>
              <span>99 Lighthouse</span>
            </div>
          </div>

        </Flex>
      </Container>
    </section>
  )
}

export default Hero