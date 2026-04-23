import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans text-gray-900 bg-white smooth-scroll">

      <section className="relative h-screen flex flex-col items-center justify-center text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/kahf.png')" }}
        />
        <div className="absolute inset-0 bg-black/40"></div>

<header className="absolute top-0 w-full bg-transparent flex items-center justify-between px-6 md:px-12 py-6 z-20 transition-all hover:bg-white hover:text-gray-900 group">
          <div className="text-3xl font-light tracking-tight text-white group-hover:text-gray-900 transition-colors">
            Kahf
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-white group-hover:text-gray-700 transition-colors">
            <a 
              href="https://www.kahfeveryday.com/en/shop/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:opacity-70"
            >
              Shop
            </a>
          </nav>
        </header>

        <div className="relative z-10 flex flex-col items-center text-center px-4 pt-20">
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-6 drop-shadow-md">
            Your everyday journey. Backed by expertise.
          </h1>
          <p className="text-lg md:text-xl font-light mb-10 max-w-2xl drop-shadow-md">
            Kahf elevates your daily routine. Blending care, confidence, and community in every moment.
          </p>
          
          <a 
            href="#products"
            className="bg-white hover:bg-gray-100 text-gray-900 px-10 py-4 text-sm font-bold tracking-wider transition-all hover:scale-105 shadow-xl flex items-center gap-3 rounded-sm"
          >
            DISCOVER THE ESSENTIALS
            <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </section>

      <section id="products" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everyday Companions to Build Your Confidence</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Take your daily routine to the next level with expert-backed care—crafted to move with you.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

<div className="group cursor-pointer">
            <div className="relative h-[450px] bg-[#f4f4f4] overflow-hidden mb-6 rounded-sm">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('/kahf1.webp')" }} 
              />
            </div>
            <h3 className="text-xl font-bold mb-1">Face Care</h3>
          </div>

<div className="group cursor-pointer">
            <div className="relative h-[450px] bg-[#f4f4f4] overflow-hidden mb-6 rounded-sm">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage:  "url('/kahf2.webp')" }} 
              />
            </div>
            <h3 className="text-xl font-bold mb-1">Body Care</h3>
          </div>

<div className="group cursor-pointer">
            <div className="relative h-[450px] bg-[#f4f4f4] overflow-hidden mb-6 rounded-sm">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('/kahf3.webp')" }} 
              />
            </div>
            <h3 className="text-xl font-bold mb-1">Fragrance</h3>
          </div>
        </div>

      </section>


      <footer className="bg-gray-900 text-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div className="col-span-1 md:col-span-1">
            <h4 className="text-3xl font-light tracking-tight mb-6">Kahf</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empower Your Routine with Proven Care.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}