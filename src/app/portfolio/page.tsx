import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Portfolio | WebApp Dev Company',
  description: 'Explore our portfolio of web application development projects',
};

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with product management, cart functionality, payment processing, and order tracking.',
    technologies: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Stripe'],
    image: '/portfolio/ecommerce.svg',
    link: '/portfolio/ecommerce',
  },
  {
    id: 2,
    title: 'Healthcare Management System',
    description: 'A comprehensive healthcare management system for clinics and hospitals with appointment scheduling, patient records, and billing.',
    technologies: ['React', 'Express.js', 'PostgreSQL', 'Socket.io', 'AWS'],
    image: '/portfolio/healthcare.svg',
    link: '/portfolio/healthcare',
  },
  {
    id: 3,
    title: 'Real Estate Marketplace',
    description: 'A real estate platform connecting buyers, sellers, and agents with property listings, virtual tours, and mortgage calculators.',
    technologies: ['Next.js', 'TypeScript', 'Firebase', 'Google Maps API', 'Tailwind CSS'],
    image: '/portfolio/realestate.svg',
    link: '/portfolio/realestate',
  },
  {
    id: 4,
    title: 'Learning Management System',
    description: 'An educational platform for online courses with video lectures, quizzes, progress tracking, and certification.',
    technologies: ['React', 'Redux', 'Node.js', 'MongoDB', 'AWS S3'],
    image: '/portfolio/lms.svg',
    link: '/portfolio/lms',
  },
  {
    id: 5,
    title: 'Financial Dashboard',
    description: 'An interactive financial dashboard for tracking investments, expenses, and financial goals with data visualization.',
    technologies: ['Vue.js', 'Express', 'MySQL', 'D3.js', 'Docker'],
    image: '/portfolio/finance.svg',
    link: '/portfolio/finance',
  },
  {
    id: 6,
    title: 'Social Media Platform',
    description: 'A social networking platform with user profiles, posts, comments, messaging, and content moderation.',
    technologies: ['React', 'GraphQL', 'Node.js', 'MongoDB', 'Redis'],
    image: '/portfolio/social.svg',
    link: '/portfolio/social',
  },
];

export default function Portfolio() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Portfolio</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Explore our diverse collection of web applications and digital solutions that we've created for clients across various industries.
        </p>
      </div>

      {/* Filter Categories - can be made functional in future updates */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <button className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition">
          All Projects
        </button>
        <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition">
          E-Commerce
        </button>
        <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition">
          Healthcare
        </button>
        <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition">
          Education
        </button>
        <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition">
          Finance
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="h-64 bg-gray-200 relative">
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                {/* Replace with actual images in production */}
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-500 mb-2">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-gray-100 text-gray-800 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <Link 
                href={project.link} 
                className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-20 text-center bg-gradient-to-r from-primary to-secondary p-10 rounded-2xl text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Let's discuss how we can help bring your vision to life with our web application development expertise.
        </p>
        <Link 
          href="/contact" 
          className="inline-block px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition"
        >
          Contact Us Today
        </Link>
      </div>
    </div>
  );
}