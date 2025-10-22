import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'About Us | WebApp Dev Company',
  description: 'Learn about our web application development company, our mission, values, and team',
};

const teamMembers = [
  {
    id: 1,
    name: 'Alex Johnson',
    role: 'Founder & CEO',
    bio: 'With over 15 years of experience in web development and software engineering, Alex founded the company with a vision to create impactful digital solutions.',
    image: '/team/alex.svg',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Lead Developer',
    bio: 'Sarah specializes in front-end development with expertise in React, Vue, and Angular. She leads our development team with a focus on clean code and performance.',
    image: '/team/sarah.svg',
  },
  {
    id: 3,
    name: 'Michael Rodriguez',
    role: 'UX/UI Designer',
    bio: 'Michael brings creative vision to our projects, ensuring all our applications are not only functional but also intuitive and visually appealing.',
    image: '/team/michael.svg',
  },
  {
    id: 4,
    name: 'Priya Patel',
    role: 'Backend Developer',
    bio: 'Priya is our backend expert, specializing in Node.js, Python, and database architecture. She ensures our applications are robust, secure, and scalable.',
    image: '/team/priya.svg',
  },
  {
    id: 5,
    name: 'David Kim',
    role: 'Project Manager',
    bio: 'David oversees project timelines and client communication, ensuring smooth delivery and exceeding client expectations on every project.',
    image: '/team/david.svg',
  },
  {
    id: 6,
    name: 'Emma Wilson',
    role: 'QA Specialist',
    bio: 'Emma leads our quality assurance process, implementing rigorous testing protocols to ensure our applications are bug-free and reliable.',
    image: '/team/emma.svg',
  },
];

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Company Overview */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Our Company</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're a passionate team of developers, designers, and digital strategists dedicated to creating exceptional web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-gray-700 mb-4">
              Founded in 2015, our company began with a simple mission: to help businesses transform their digital presence through innovative web applications. What started as a small team of three developers has grown into a full-service web development agency with expertise across multiple technologies and industries.
            </p>
            <p className="text-gray-700 mb-4">
              Over the years, we've partnered with startups, mid-sized businesses, and enterprise clients to deliver custom web solutions that drive growth and enhance user experiences. Our collaborative approach and commitment to quality have earned us a reputation as a trusted development partner.
            </p>
            <p className="text-gray-700">
              Today, we continue to push the boundaries of what's possible on the web, staying at the forefront of emerging technologies while maintaining our core values of quality, innovation, and client satisfaction.
            </p>
          </div>
          <div className="bg-gray-200 h-80 rounded-xl flex items-center justify-center">
            <div className="text-gray-400">
              {/* Placeholder for company image */}
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Mission & Values</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're guided by a set of core principles that inform everything we do.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Innovation</h3>
            <p className="text-gray-700">
              We constantly explore new technologies and approaches to deliver cutting-edge solutions that keep our clients ahead of the curve.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Collaboration</h3>
            <p className="text-gray-700">
              We believe in working closely with our clients, treating their projects as our own and involving them throughout the development process.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Quality</h3>
            <p className="text-gray-700">
              We never compromise on quality, ensuring every line of code is clean, efficient, and maintainable for long-term success.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The talented individuals who bring our projects to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-64 bg-gray-200 relative">
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  {/* Placeholder for team member images */}
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-gradient-to-r from-primary to-secondary p-10 rounded-2xl text-white">
        <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          We're always looking for talented individuals to join our growing team. Check out our current openings or send us your resume.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link 
            href="/careers" 
            className="inline-block px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            View Openings
          </Link>
          <Link 
            href="/contact" 
            className="inline-block px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}