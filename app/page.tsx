import AboutSection from '@/src/components/AboutSection';
import ServicesSection from '@/src/components/ServicesSection';
import ContactSection from '@/src/components/ContactSection';

export default function Home() {
  return (
    <main>
      <section className="w-full max-w-xl mx-auto text-center space-y-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Your Local IT Experts
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          Reliable & professional IT services for small businesses in your community. From tech support to network solutions, we've got you covered.
        </p>
        <button className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Get a Free Consultation
        </button>
      </section>
      <AboutSection />
      <ContactSection />
      <ServicesSection />
    </main>
  );
}
