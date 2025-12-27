import React from "react";

const Header = () => (
  <header className="flex items-center justify-between py-4 px-6 bg-gray-100">
    <h1 className="text-xl font-bold text-gray-900">My Site</h1>
    <nav className="flex space-x-4">
      <a href="#" className="text-gray-700 hover:text-blue-600">Link 1</a>
      <a href="#" className="text-gray-700 hover:text-blue-600">Link 2</a>
    </nav>
  </header>
);

export default Header;
