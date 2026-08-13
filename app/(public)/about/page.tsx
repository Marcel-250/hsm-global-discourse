'use client';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">About HSM Global Discourse</h1>
      
      <div className="prose prose-lg max-w-none">
        <p className="text-lg text-gray-600 mb-6">
          HSM Global Discourse is a comprehensive online platform dedicated to training the next generation of global leaders in Model United Nations, Debate, and Public Speaking.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Our Mission</h2>
        <p className="text-gray-600 mb-6">
          We believe that effective communication, critical thinking, and diplomatic skills are essential in today's world. Our mission is to provide accessible, high-quality training to students and professionals worldwide.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">What We Do</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
          <li>Offer comprehensive training in Model UN, Debate, and Public Speaking</li>
          <li>Provide a platform for uploading and sharing research papers and academic work</li>
          <li>Facilitate Model UN sessions with full preparation workspaces</li>
          <li>Issue verified digital certificates upon course completion</li>
          <li>Build a community of like-minded individuals passionate about public discourse</li>
          <li>Leverage AI technology to provide personalized feedback and assistance</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">Our Values</h2>
        <div className="bg-blue-50 p-6 rounded-lg">
          <ul className="list-none text-gray-600 space-y-3">
            <li><strong>Excellence:</strong> We strive for the highest quality in training and education</li>
            <li><strong>Inclusivity:</strong> We welcome learners from all backgrounds and experience levels</li>
            <li><strong>Innovation:</strong> We use cutting-edge technology to enhance learning</li>
            <li><strong>Integrity:</strong> We maintain academic honesty and ethical standards</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
