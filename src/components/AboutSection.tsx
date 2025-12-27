export default function AboutSection() {
    return (
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">About Us</h2>
  
          <p className="text-lg text-gray-600">
            We help small businesses keep their tech simple, secure, and reliable.
            From day-to-day support to network setup, we focus on clear solutions
            and fast response times.
          </p>
  
          <ul className="max-w-2xl mx-auto text-left list-disc list-inside space-y-2 text-gray-700">
            <li>Friendly support with clear explanations</li>
            <li>Secure setups for devices and networks</li>
            <li>Reliable maintenance and quick troubleshooting</li>
          </ul>
        </div>
      </section>
    );
  }
  