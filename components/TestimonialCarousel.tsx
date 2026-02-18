"use client";
import React, { useState } from "react";

interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

interface TestimonialCarouselProps {
  title?: string;
  testimonials?: Testimonial[];
}

const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  title = "Join the world's best brands in delivering impactful global content",
  testimonials = [
    {
      quote: "It's been a huge time-saver for us. Before, each Salsify upload would take 30 minutes to an hour. Now with Smartcat, it's done in just the click of a button.",
      author: "Dawn Powell",
      company: "Kids2",
    },
    {
      quote: "It was a fast turnaround from the start. It took us less than two weeks to translate a large content volume. Smartcat made it a lot less stressful for us.",
      author: "Cynthia Gibbs",
      company: "Intradiem",
    },
    {
      quote: "Smartcat has helped us to achieve the consistency and scalability we were looking for. It's been a game-changer for our team at expondo.",
      author: "Julia Emge",
      company: "expondo",
    },
    {
      quote: "With Smartcat's AI and human collaborative workflows, we were able to roll out much more global content than before in less time.",
      author: "Chiara Zannoni",
      company: "Babbel",
    },
    {
      quote: "We're able to complete global content projects a lot faster than before.",
      author: "Gina Groß",
      company: "Wunderman Thompson",
    },
  ],
}) => {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] text-center mb-14">{title}</h2>
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 min-h-[200px]">
            <svg className="w-10 h-10 text-[#4B2AAD] mb-6 opacity-30" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-lg text-gray-700 leading-relaxed italic mb-8">
              &ldquo;{testimonials[active].quote}&rdquo;
            </p>
            <div>
              <div className="font-semibold text-[#1A1A2E]">{testimonials[active].author}</div>
              <div className="text-sm text-gray-500">{testimonials[active].company}</div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  active === i ? "bg-[#4B2AAD] w-8" : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
