export default function Portfolio() {
  return (
    <div className="bg-[#0B0F19] text-[#F9FAFB] font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-200 min-h-screen relative overflow-hidden">
      
      {/* Navbar */}
      <nav className="absolute top-0 w-full z-50 bg-transparent">
        <div className="max-w-[1200px] mx-auto px-8 py-8 flex items-center justify-between">
          <div className="text-[#F9FAFB] font-bold text-3xl tracking-tighter">M<span className="text-emerald-500">.</span></div>
          <div className="hidden md:flex gap-10 text-[18px] text-[#A1A1AA]">
            <a href="#about" className="hover:text-emerald-400 transition-colors hover:-translate-y-px">About</a>
            <a href="#projects" className="hover:text-emerald-400 transition-colors hover:-translate-y-px">Projects</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors hover:-translate-y-px">Contact</a>
          </div>
        </div>
      </nav>

      {/* Vertical Social Links */}
      <div className="fixed left-8 bottom-0 flex flex-col items-center gap-6 z-50 hidden md:flex">
        <a href="#" title="GitHub" className="text-[#A1A1AA] hover:text-emerald-400 hover:-translate-y-1 transition-all">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
        </a>
        <a href="#" title="LinkedIn" className="text-[#A1A1AA] hover:text-emerald-400 hover:-translate-y-1 transition-all">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
        <a href="#" title="X" className="text-[#A1A1AA] hover:text-emerald-400 hover:-translate-y-1 transition-all">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.925H5.03z"></path></svg>
        </a>
        <a href="#" title="Instagram" className="text-[#A1A1AA] hover:text-emerald-400 hover:-translate-y-1 transition-all">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
        </a>
        <div className="w-px h-24 bg-[#A1A1AA]/50 mt-2"></div>
      </div>

      <main className="max-w-[1200px] mx-auto px-6 z-10 relative">
        
        {/* 1. Hero Section */}
        <section id="hero" className="min-h-[85vh] flex items-center py-[120px] md:pl-20">
          <div className="flex-1 space-y-2 animate-fade-up">
            <p className="text-emerald-400 font-medium tracking-wide">Hi, my name is</p>
            <h1 className="text-[#F9FAFB] text-[64px] font-[700] tracking-tight leading-[1.1]">
              Manan Aggarwal<span className="text-emerald-500">.</span> 
            </h1>
              <h2 className="text-[24px] font-[700] text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500">
                building modern full-stack & web3 applications
            </h2>
            <p className="text-[16px] font-[300] text-[#A1A1AA] max-w-2xl">
              I'm a Computer Science student who enjoys building scalable products across the stack. From crafting responsive interfaces with Next.js and Tailwind to designing backend systems with Spring Boot and exploring blockchain technologies — I love turning ideas into real, usable software.
            </p>
            
              <a href="#contact" className="flex w-35 border border-emerald-500/50 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 hover:scale-105 transition-all duration-200 px-[22px] py-[14px] rounded-[12px] font-medium shadow-sm">
                Get In Touch
              </a>
            
          </div>
        </section>

        {/* 2. & 3. About Section & Tech Stack */}
        <section id="about" className="py-[120px]">
          <h2 className="text-emerald-400 text-[40px] font-semibold mb-[64px] text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-[64px] items-center">
            <div className="aspect-square rounded-[16px] bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center text-[#A1A1AA] text-lg font-medium tracking-widest uppercase">Profile Avatar</div>
            </div>
            <div className="space-y-10">
              <div className="space-y-6 text-[#A1A1AA] text-[16px] leading-[1.6]">
                <p>
                  Hello! I'm Manan Aggarwal, a CSE student and Web3 Dev who enjoys building modern web applications. I work primarily with Next.js and Spring Boot, focusing on creating scalable products and clean user experiences.
<br /><br/>
I'm also involved in Web3 and blockchain technologies, curious about how decentralized systems can power the next generation of applications. I enjoy working across the stack, experimenting with new ideas, and continuously improving through building real projects.
<br /><br/>
When I’m not coding, you’ll probably find me exploring new tech, attending developer communities, or relaxing with music, gaming, or anime
                </p>
               
              </div>
              
              {/* Removed inline Tech Stack block */}
            </div>
          </div>

          {/* Tech Stack Marquee */}
          <div 
            className="mt-24 relative flex overflow-hidden w-full group py-4"
            style={{ 
              maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
            }}
          >
            <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] items-center">
              {[...Array(2)].map((_, arrayIndex) => (
                <div key={arrayIndex} className="flex shrink-0 gap-16 px-8 items-center justify-center">
                  {[
                    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
                    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
                    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
                    { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
                    { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
                    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-plain.svg" },
                    { name: "GraphQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg" },
                    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-plain.svg" },
                    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-plain.svg" },
                    { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-plain.svg" },
                    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-plain.svg" },
                    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-plain.svg" },
                    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
                    { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
                  ].map((skill, i) => (
                    <div key={`${arrayIndex}-${i}`} className="flex items-center justify-center shrink-0 w-12 h-12 sm:w-14 sm:h-14">
                      <img 
                        title={skill.name} 
                        src={skill.icon} 
                        alt={skill.name} 
                        className="w-full h-full object-contain filter grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.1)] transition-all duration-300 cursor-pointer" 
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Projects */}
        <section id="projects" className="py-[120px]">
          <h2 className="text-emerald-400 text-[40px] font-semibold mb-[64px] text-center">Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[32px]">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="group hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-200 bg-white/[0.04] border border-white/[0.08] rounded-[16px] p-[24px] backdrop-blur-[8px] flex flex-col h-full">
                <div className="w-full aspect-[4/3] bg-[#0F172A] rounded-[8px] mb-6 overflow-hidden relative border border-white/10">
                   <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-[20px] font-bold mb-2 text-[#F9FAFB]">SaaS Analytics Tool</h3>
                <p className="text-[14px] text-[#A1A1AA] mb-6 flex-grow">
                  A high-performance dashboard application tracking real-time events and user metrics scaled to 1M+ active events.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-[12px] px-2 py-1 bg-white/5 rounded text-gray-300">Next.js</span>
                  <span className="text-[12px] px-2 py-1 bg-white/5 rounded text-gray-300">Spring Boot</span>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 py-2 text-sm font-medium rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">Live Demo</button>
                  <button className="flex-1 py-2 text-sm font-medium rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">GitHub</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. What I Do */}
        <section className="py-[120px]">
          <h2 className="text-emerald-400 text-[40px] font-semibold mb-[64px] text-center">What I Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px]">
            {[
              "Full Stack Web Development", "API & Backend Engineering", "Modern Frontend Interfaces",
              "SaaS Application Architecture", "Performance Optimization", "Scalable System Design"
            ].map((feature, i) => (
              <div key={i} className="bg-white/[0.04] border border-white/[0.08] rounded-[16px] p-[24px] backdrop-blur-[8px] hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-200">
                {/* <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-600 to-gray-800 mb-4 opacity-80" /> */}
                <h3 className="text-[18px] font-medium mb-2">{feature}</h3>
                <p className="text-[#A1A1AA] text-[14px]">Building robust, maintainable solutions tailored for performance and scale in enterprise and startup ecosystems.</p>
              </div>
            ))}
          </div>
        </section>



        {/* 7. Contact */}
        <section id="contact" className="py-[120px] max-w-2xl mx-auto text-center">
            <h2 className="text-emerald-400 text-[50px] font-bold mb-6">Get In Touch</h2>
            <p className="text-[16px] text-[#A1A1AA] mb-12">I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
            
            <a 
              href="mailto:hello@example.com" 
              className="inline-block bg-white text-black hover:bg-gray-200 transition-colors py-4 px-8 rounded-xl font-medium shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-105 duration-200"
            >
              Say Hello
            </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-[#A1A1AA] text-sm relative z-10">
        <p>© {new Date().getFullYear()} Stitch Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}
