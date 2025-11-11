import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-8">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-2">
          
          {/* Right Column - Newsletter */}
          <div className="border-b z-30 border-gray-100 py-8 lg:order-last lg:border-b-0 lg:border-s lg:py-16 lg:ps-16">
            <div className="mt-8 space-y-4 lg:mt-0">
              {/* Green accent line */}
              <span 
                className="hidden h-1 w-10 rounded lg:block"
                style={{ backgroundColor: '#3A9781' }}
              ></span>
              
              <div>
                <h2 
                  className="text-2xl font-medium text-gray-900"
                  style={{ 
                    fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
                  }}
                >
                  Subscribe to our Newsletter
                </h2>
                <p className="mt-4 max-w-lg text-gray-500">
                  Subscribe to our newsletter and stay ahead of the curve! Receive exclusive updates on our latest innovations, special offers, and breakthrough insights delivered straight to your inbox. Join our community and be the first to know what's next in technology and beyond.
                </p>
              </div>
              
              {/* Newsletter Form */}
              <form className="mt-6 w-full">
                <label htmlFor="UserEmail" className="sr-only">Email</label>
                <div className="rounded-md border border-gray-100 p-2 focus-within:ring sm:flex sm:items-center sm:gap-4">
                  <div className="w-full">
                    <div className="relative flex flex-col gap-1">
                      <input 
                        type="email" 
                        id="UserEmail"
                        className="flex py-3 px-4 w-full rounded-xl border-2 bg-transparent text-sm transition-colors placeholder:text-gray-400 outline-none focus:border-green-500 focus:ring-0 border-none"
                        placeholder="Enter email..."
                        style={{ 
                          fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
                        }}
                      />
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="mt-1 w-full rounded px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-none sm:mt-0 sm:w-auto sm:shrink-0"
                    style={{ backgroundColor: '#3A9781' }}
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Left Column - Company Links & Social */}
          <div className="py-8 lg:pe-16 z-30 flex flex-col gap-8">
            
            {/* Company & Helpful Links */}
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {/* Company Links */}
              <div>
                <p className="font-medium text-gray-900">Company</p>
                <ul className="mt-6 space-y-4 text-sm">
                  {['About Us', 'Projects', 'News'].map((link) => (
                    <li key={link}>
                      <a 
                        href="#" 
                        className="text-gray-700 transition hover:opacity-75"
                        style={{ 
                          fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Helpful Links */}
              <div>
                <p className="font-medium text-gray-900">Helpful Links</p>
                <ul className="mt-6 space-y-4 text-sm">
                  {['Contact', 'Privacy Policy'].map((link) => (
                    <li key={link}>
                      <a 
                        href="#" 
                        className="text-gray-700 transition hover:opacity-75"
                        style={{ 
                          fontFamily: 'Ubuntu, Segoe UI, Roboto, Oxygen, sans-serif'
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Social Media Links */}
<div className="flex items-center gap-4">
  {/* LinkedIn */}
  <a 
    target="_blank" 
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    href="https://ae.linkedin.com/company/tektronixtechnologies"
    className="text-gray-600 hover:text-green-600 transition-colors"
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect width="4" height="12" x="2" y="9"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  </a>

  {/* Instagram */}
  <a 
    target="_blank" 
    rel="noopener noreferrer"
    aria-label="Instagram"
    href="https://www.instagram.com/tektronixtechnology/"
    className="text-gray-600 hover:text-green-600 transition-colors"
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
    </svg>
  </a>

  {/* Facebook */}
  <a 
    target="_blank" 
    rel="noopener noreferrer"
    aria-label="Facebook"
    href="https://www.facebook.com/tektronixtechnologies"
    className="text-gray-600 hover:text-green-600 transition-colors"
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  </a>
</div>
            {/* Copyright */}
            <div className="border-t border-gray-100 pt-8">
              <p className="text-xs text-gray-500">
                © 2025. Tektronix Technologies. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;