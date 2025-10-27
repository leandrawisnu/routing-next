export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-8">About Our Company</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
        <p className="mb-4 text-gray-700">
          Founded in 2023, our company has been at the forefront of delivering exceptional products and services to customers worldwide. 
          What started as a small team with a big vision has grown into a thriving business with a global presence.
        </p>
        <p className="text-gray-700">
          We believe in innovation, quality, and customer satisfaction above all else. Our team of dedicated professionals works 
          tirelessly to bring you the best solutions for your needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-700">
            To provide high-quality products and exceptional service that exceeds our customers' expectations while maintaining 
            sustainable business practices and fostering a positive impact on our community.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Customer-first approach</li>
            <li>Innovation and creativity</li>
            <li>Integrity and transparency</li>
            <li>Sustainability and responsibility</li>
            <li>Teamwork and collaboration</li>
          </ul>
        </div>
      </div>
    </div>
  );
}