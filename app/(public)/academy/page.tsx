'use client';

import { BookOpen, GraduationCap, Mic } from 'lucide-react';
import Link from 'next/link';

export default function Academy() {
  const programs = [
    {
      icon: GraduationCap,
      title: 'Model UN Training',
      description: 'Master the art of diplomacy and international relations',
      color: 'blue',
    },
    {
      icon: Mic,
      title: 'Debate Training',
      description: 'Develop argumentation and critical thinking skills',
      color: 'green',
    },
    {
      icon: BookOpen,
      title: 'Public Speaking',
      description: 'Enhance your presentation and communication abilities',
      color: 'purple',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">HSM Academy</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Comprehensive training programs to develop your skills in Model UN, Debate, and Public Speaking
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {programs.map((program) => {
          const Icon = program.icon;
          return (
            <div key={program.title} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <Icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">{program.title}</h3>
              <p className="text-gray-600 mb-4">{program.description}</p>
              <Link
                href="/dashboard/learning"
                className="text-blue-600 font-semibold hover:text-blue-700 transition"
              >
                Explore Course →
              </Link>
            </div>
          );
        })}
      </div>

      <div className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Why Join?</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Learn from experienced mentors and industry experts</li>
          <li>Access comprehensive learning materials and resources</li>
          <li>Get hands-on practice through assignments and exercises</li>
          <li>Receive personalized feedback on your work</li>
          <li>Earn recognized certificates upon completion</li>
        </ul>
      </div>
    </div>
  );
}
