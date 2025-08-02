import React from 'react';

const AboutUs = () => {
  return (
    <div className="bg-yellow-50 min-h-screen px-6 py-12">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-4xl font-bold text-red-600 text-center mb-6">
          🍕 About Us
        </h1>
        <p className="text-gray-700 text-lg mb-6 text-center">
          Welcome to <strong>ByteBite</strong>, where delicious meets convenience!
        </p>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-orange-600 mb-2">Who We Are</h2>
          <p className="text-gray-700 text-base">
            Founded by pizza lovers, for pizza lovers, <strong>ByteBite</strong> was built with one goal in mind:
            to make getting great pizza as easy as ordering your favorite playlist.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-orange-600 mb-2">What We Deliver</h2>
          <ul className="list-none space-y-2">
            <li className="flex items-start">
              <span className="mr-2">🔥</span>
              <span><strong>Fresh Ingredients</strong> – Only the best, locally-sourced ingredients go into our pies.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">⏱️</span>
              <span><strong>Fast Delivery</strong> – Our streamlined system gets your order to you hot and fast.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">📱</span>
              <span><strong>Easy Ordering</strong> – A clean, simple app that makes your cravings just a tap away.</span>
            </li>
            {/* <li className="flex items-start">
              <span className="mr-2">💬</span>
              <span><strong>Real Support</strong> – Got a question? Our friendly support team is here to help.</span>
            </li> */}
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-orange-600 mb-2">Why Choose Us?</h2>
          <p className="text-gray-700 text-base">
            We blend traditional pizza-making craft with modern technology to offer a seamless experience from oven to your front door.
            Every pizza is made with care, delivered with love, and served with the speed you need.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-orange-600 mb-2">Our Promise</h2>
          <p className="text-gray-700 text-base">
            At <strong>ByteBite</strong>, we don’t just deliver food — we deliver joy, one slice at a time.
            Whether it’s game night, a family dinner, or a solo Movie binge, we’re here to make every moment tastier.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
