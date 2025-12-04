import React from 'react';
import { motion } from 'framer-motion';

export const Languages = () => {
  const languages = [
    { name: 'JavaScript', level: 95, color: 'bg-yellow-400' },
    { name: 'TypeScript', level: 90, color: 'bg-blue-500' },
    { name: 'React', level: 92, color: 'bg-cyan-400' },
    { name: 'Node.js', level: 85, color: 'bg-green-500' },
    { name: 'Python', level: 80, color: 'bg-blue-600' },
    { name: 'SQL', level: 75, color: 'bg-purple-500' },
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Languages & Technologies</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My technical proficiency across various programming languages and frameworks.
          </p>
        </div>

        <div className="max-w-3xl mx-auto grid gap-8">
          {languages.map((lang, index) => (
            <div key={lang.name} className="relative">
              <div className="flex justify-between mb-2">
                <span className="font-medium text-lg">{lang.name}</span>
                <span className="text-gray-400">{lang.level}%</span>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.level}%` }}
                  viewport={{ once: false }}
                  transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                  className={`h-full ${lang.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
