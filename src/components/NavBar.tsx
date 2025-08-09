"use client"
import { MapPin, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function NavBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return(
        <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900"><Link href="/">Veranda</Link></span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="/browse" className="text-gray-700 hover:text-emerald-600 transition-colors">Browse</a>
              <a href="listProperty" className="text-gray-700 hover:text-emerald-600 transition-colors">List Property</a>
              <a href="/about" className="text-gray-700 hover:text-emerald-600 transition-colors">About</a>
              <a href="/contact" className="text-gray-700 hover:text-emerald-600 transition-colors">Contact</a>
              <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                <a href='/signIn'>Sign In</a>
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-6 space-y-4">
              <a href="/browse" className="block text-gray-700 hover:text-emerald-600">Browse</a>
              <a href="/listProperty" className="block text-gray-700 hover:text-emerald-600">List Property</a>
              <a href="/about" className="block text-gray-700 hover:text-emerald-600">About</a>
              <a href="/contact" className="block text-gray-700 hover:text-emerald-600">Contact</a>
              <button className="w-full bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                <a href="/signIn">Sign In</a>
              </button>
            </div>
          </div>
        )}
      </nav>
    )
    
}