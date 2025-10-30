import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Card, CardHeader, CardContent } from './Card';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CTO at TechCorp',
    image: 'https://i.pravatar.cc/150?img=1',
    content: 'CloudFlow has transformed how we handle our workflows. We\'ve reduced manual tasks by 80% and our team is more productive than ever.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager at StartupXYZ',
    image: 'https://i.pravatar.cc/150?img=13',
    content: 'The best automation platform we\'ve used. The AI-powered features are game-changing and the support team is incredibly responsive.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Operations Director at GlobalCo',
    image: 'https://i.pravatar.cc/150?img=5',
    content: 'We\'ve automated over 200 workflows with CloudFlow. The ROI has been incredible - saved us over $100k in the first year alone.',
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-primary mb-4"
          >
            Loved by
            <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
              {' '}Thousands
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            See what our customers have to say about their experience
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card hover className="h-full">
                <CardHeader>
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-700 mb-6 italic">
                    "{testimonial.content}"
                  </p>
                </CardHeader>
                <CardContent>
                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-primary">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
