import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Card, CardHeader, CardContent } from './Card';
import { Button } from './Button';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 29,
    annualPrice: 290,
    description: 'Perfect for individuals and small teams',
    features: [
      '100 workflow executions/month',
      '5 team members',
      'Basic analytics',
      'Email support',
      'API access',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    monthlyPrice: 99,
    annualPrice: 990,
    description: 'For growing businesses',
    features: [
      '1,000 workflow executions/month',
      '25 team members',
      'Advanced analytics',
      'Priority support',
      'API access',
      'Custom integrations',
      'Advanced security',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 299,
    annualPrice: 2990,
    description: 'For large organizations',
    features: [
      'Unlimited executions',
      'Unlimited team members',
      'Real-time analytics',
      '24/7 dedicated support',
      'API access',
      'Custom integrations',
      'Enterprise security',
      'SLA guarantee',
      'Dedicated account manager',
    ],
    popular: false,
  },
];

export const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-primary mb-4"
          >
            Simple, Transparent
            <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
              {' '}Pricing
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-600 mb-8"
          >
            Choose the perfect plan for your needs. Cancel anytime.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-4"
          >
            <span className={`font-medium ${!isAnnual ? 'text-accent' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              style={{ backgroundColor: isAnnual ? '#8B5CF6' : '#cbd5e1' }}
            >
              <span
                className="absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full transition-transform duration-300"
                style={{ transform: isAnnual ? 'translateX(28px)' : 'translateX(0)' }}
              />
            </button>
            <span className={`font-medium ${isAnnual ? 'text-accent' : 'text-gray-500'}`}>
              Annual
              <span className="ml-2 text-sm text-green-600 font-semibold">Save 17%</span>
            </span>
          </motion.div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-accent to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              <Card
                hover
                className={`h-full ${
                  plan.popular ? 'ring-2 ring-accent shadow-xl' : ''
                }`}
              >
                <CardHeader className="text-center">
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-primary">
                      ${isAnnual ? Math.floor(plan.annualPrice / 12) : plan.monthlyPrice}
                    </span>
                    <span className="text-gray-600 ml-2">/month</span>
                  </div>
                  {isAnnual && (
                    <p className="text-sm text-gray-500">
                      Billed annually (${plan.annualPrice}/year)
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  <Button
                    variant={plan.popular ? 'primary' : 'outline'}
                    className="w-full mb-6"
                  >
                    Get Started
                  </Button>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center mt-0.5">
                          <Check className="text-accent" size={14} />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
