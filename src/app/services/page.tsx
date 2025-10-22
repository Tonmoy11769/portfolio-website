import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Services | WebApp Dev Company',
  description: 'Explore our comprehensive web application development services',
};

const services = [
  {
    id: 1,
    title: 'Custom Web Application Development',
    description: 'We build tailored web applications that address your specific business needs, from simple tools to complex enterprise systems.',
    features: [
      'Full-stack development with modern technologies',
      'Scalable architecture for future growth',
      'Secure and performant applications',
      'Responsive design for all devices',
      'Integration with existing systems'
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    )
  },
  {
    id: 2,
    title: 'E-Commerce Solutions',
    description: 'Transform your business with a powerful online store that drives sales and provides an exceptional shopping experience.',
    features: [
      'Custom shopping cart and checkout flows',
      'Product catalog and inventory management',
      'Payment gateway integration',
      'Order processing and fulfillment',
      'Customer account management'
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    )
  },
  {
    id: 3,
    title: 'Progressive Web Apps (PWAs)',
    description: 'Deliver app-like experiences through the web with fast-loading, offline-capable applications that increase engagement.',
    features: [
      'Offline functionality',
      'Push notifications',
      'Home screen installation',
      'Fast loading and performance',
      'Cross-platform compatibility'
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: 4,
    title: 'UI/UX Design',
    description: 'Create intuitive, engaging user experiences that delight your customers and achieve your business goals.',
    features: [
      'User research and persona development',
      'Wireframing and prototyping',
      'Visual design and branding',
      'Usability testing',
      'Accessibility compliance'
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    )
  },
  {
    id: 5,
    title: 'API Development & Integration',
    description: 'Connect your applications with third-party services or build custom APIs to extend your platform\'s capabilities.',
    features: [
      'RESTful API design and development',
      'GraphQL implementation',
      'Third-party API integration',
      'API documentation',
      'Authentication and security'
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: 6,
    title: 'Maintenance & Support',
    description: 'Keep your web applications running smoothly with our comprehensive maintenance and support services.',
    features: [
      'Bug fixes and issue resolution',
      'Performance optimization',
      'Security updates and patches',
      'Feature enhancements',
      '24/7 technical support'
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  }
];

export default function Services() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We offer comprehensive web application development services to help businesses thrive in the digital world.
        </p>
      </div>

      {/* Services Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {services.map((service) => (
          <div key={service.id} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="text-primary mb-6">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
            <p className="text-gray-600 mb-6">{service.description}</p>
            <Link 
              href={`/services/${service.id}`} 
              className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition"
            >
              Learn More
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        ))}
      </div>

      {/* Featured Service */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-2xl p-10 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Custom Web Application Development</h2>
            <p className="text-lg mb-6">
              Our flagship service delivers tailor-made web applications that solve your unique business challenges. We combine cutting-edge technology with thoughtful design to create solutions that drive growth and efficiency.
            </p>
            <ul className="space-y-3 mb-8">
              {services[0].features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <svg className="w-5 h-5 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link 
              href="/contact" 
              className="inline-block px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition"
            >
              Get Started
            </Link>
          </div>
          <div className="bg-white/10 h-80 rounded-xl flex items-center justify-center">
            <div className="text-white/50">
              {/* Placeholder for service image */}
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Development Process</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We follow a proven methodology to ensure your project is delivered on time, within budget, and to the highest standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg relative">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-6">
              1
            </div>
            <h3 className="text-xl font-bold mb-3">Discovery</h3>
            <p className="text-gray-600">
              We start by understanding your business goals, target audience, and project requirements through in-depth consultations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg relative">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-6">
              2
            </div>
            <h3 className="text-xl font-bold mb-3">Planning & Design</h3>
            <p className="text-gray-600">
              We create detailed specifications, wireframes, and prototypes to visualize the solution before development begins.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg relative">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-6">
              3
            </div>
            <h3 className="text-xl font-bold mb-3">Development</h3>
            <p className="text-gray-600">
              Our developers build your application using agile methodologies, with regular updates and milestone reviews.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg relative">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-6">
              4
            </div>
            <h3 className="text-xl font-bold mb-3">Testing & Launch</h3>
            <p className="text-gray-600">
              We rigorously test your application for quality, performance, and security before deploying it to production.
            </p>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it—hear from businesses we've helped succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
              <div>
                <h4 className="font-bold">Sarah Thompson</h4>
                <p className="text-gray-600">CEO, TechStart Inc.</p>
              </div>
            </div>
            <p className="text-gray-700 italic">
              "Working with this team was a game-changer for our business. They delivered a custom e-commerce platform that increased our online sales by 200% in the first quarter."
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
              <div>
                <h4 className="font-bold">Mark Johnson</h4>
                <p className="text-gray-600">Director, HealthPlus</p>
              </div>
            </div>
            <p className="text-gray-700 italic">
              "The healthcare management system they built for us has streamlined our operations and improved patient satisfaction. Their attention to detail and industry knowledge was impressive."
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-gradient-to-r from-primary to-secondary p-10 rounded-2xl text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Let's discuss how our web application development services can help you achieve your business goals.
        </p>
        <Link 
          href="/contact" 
          className="inline-block px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition"
        >
          Schedule a Consultation
        </Link>
      </div>
    </div>
  );
}