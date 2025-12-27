import React from 'react';

const ServicesSection: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center">
            <div className="mb-4 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              {/* Placeholder for an icon */}
              <span className="text-2xl text-blue-500 font-bold">A</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-center">Service One</h3>
            <p className="text-gray-600 text-center">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vel urna a arcu facilisis.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center">
            <div className="mb-4 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              {/* Placeholder for an icon */}
              <span className="text-2xl text-green-500 font-bold">B</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-center">Service Two</h3>
            <p className="text-gray-600 text-center">
              Quisque egestas, velit vitae placerat tristique, nisi erat dictum orci, in cursus nunc mauris et nisl.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center">
            <div className="mb-4 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              {/* Placeholder for an icon */}
              <span className="text-2xl text-purple-500 font-bold">C</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-center">Service Three</h3>
            <p className="text-gray-600 text-center">
              Donec ac nisi eget sapien blandit dictum. Proin dictum sapien eu feugiat venenatis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
