"use client"
import React, { JSX, useState } from 'react';
import { MapPin, Menu, X, Phone, Mail, Clock, MessageSquare, Send, ChevronDown, CheckCircle, AlertCircle } from 'lucide-react';

interface ContactMethod {
  icon: React.ReactNode;
  title: string;
  description: string;
  value: string;
  available: string;
}

interface Office {
  city: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

interface FAQ {
  question: string;
  answer: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  inquiryType: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function ContactPage(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: ''
  });

  const contactMethods: ContactMethod[] = [
    {
      icon: <Phone className="w-8 h-8 text-emerald-600" />,
      title: "Call Us",
      description: "Speak directly with our support team",
      value: "+234 701 234 5678",
      available: "Mon-Fri, 8AM-6PM WAT"
    },
    {
      icon: <Mail className="w-8 h-8 text-emerald-600" />,
      title: "Email Us",
      description: "Send us a detailed message",
      value: "hello@veranda.com",
      available: "24/7 - We respond within 2 hours"
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-emerald-600" />,
      title: "Live Chat",
      description: "Get instant help from our team",
      value: "Start Chat",
      available: "Mon-Fri, 8AM-10PM WAT"
    }
  ];

  const offices: Office[] = [
    {
      city: "Lagos",
      address: "Plot 15, Admiralty Way, Lekki Phase 1, Lagos State",
      phone: "+234 701 234 5678",
      email: "lagos@veranda.com",
      hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM"
    },
    {
      city: "Abuja",
      address: "Suite 204, Emab Plaza, Wuse 2, FCT Abuja",
      phone: "+234 701 234 5679",
      email: "abuja@veranda.com",
      hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM"
    },
    {
      city: "Port Harcourt",
      address: "12A, Aba Road, GRA Phase 2, Port Harcourt, Rivers State",
      phone: "+234 701 234 5680",
      email: "portharcourt@veranda.com",
      hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM"
    }
  ];

  const faqs: FAQ[] = [
    {
      question: "How do I list my property on Veranda?",
      answer: "Listing your property is simple! Click on 'List Property' in the navigation menu, fill out the property details form, upload high-quality photos, and our team will verify your listing within 24 hours. There's no upfront cost - we only charge a small commission when you successfully rent out your property."
    },
    {
      question: "Are all properties on Veranda verified?",
      answer: "Yes! Every property on our platform goes through a rigorous verification process. Our team physically inspects each property, verifies ownership documents, and ensures all information is accurate before listing. You'll see a 'Verified' badge on all approved properties."
    },
    {
      question: "How does the booking process work?",
      answer: "Once you find a property you like, you can book a viewing or make an inquiry directly through our platform. For confirmed rentals, we facilitate secure payment processing and provide digital lease agreements. Our customer support team guides you through every step."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept various payment methods including bank transfers, debit cards, and mobile money platforms like Paystack and Flutterwave. All payments are processed securely, and we provide instant receipts for all transactions."
    },
    {
      question: "Is there a fee for tenants to use Veranda?",
      answer: "No, browsing and searching for properties on Veranda is completely free for tenants. We only charge property owners a small commission when their property is successfully rented. Our goal is to make finding your perfect home as accessible as possible."
    },
    {
      question: "How quickly do you respond to inquiries?",
      answer: "We pride ourselves on quick response times! Email inquiries are typically answered within 2 hours during business hours. Live chat provides instant responses, and phone calls are answered immediately during our operating hours (8AM-6PM WAT, Monday-Friday)."
    },
    {
      question: "Can I get help with legal documentation?",
      answer: "Absolutely! We provide template lease agreements and can connect you with verified legal professionals for more complex documentation needs. Our team can also guide you through the rental agreement process to ensure everything is legally sound."
    },
    {
      question: "What if I have issues with a property after renting?",
      answer: "We offer ongoing support even after you've moved in. Contact our customer service team, and we'll work with the property owner to resolve any issues. We also maintain a dispute resolution process to ensure fair outcomes for all parties."
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.inquiryType) newErrors.inquiryType = 'Please select an inquiry type';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e?: React.FormEvent): Promise<void> => {
    if (e) e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: ''
      });
    }, 3000);
  };

  const toggleFAQ = (index: number): void => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Get in 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Touch
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Have questions about finding your perfect home? Need help with listing your property? 
            We&apos;re here to help you every step of the way.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-emerald-50 transition-colors duration-300 group">
                <div className="bg-emerald-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {method.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{method.title}</h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <div className="text-emerald-600 font-semibold text-lg mb-2">{method.value}</div>
                <p className="text-sm text-gray-500">{method.available}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Office Locations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we&apos;ll get back to you as soon as possible. 
                All fields are required.
              </p>

              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center">
                  <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-emerald-800 mb-2">Message Sent!</h3>
                  <p className="text-emerald-700">
                    Thank you for contacting us. We&apos;ll respond within 2 hours during business hours.
                  </p>
                </div>
              ) : (
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${
                          errors.name ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter your full name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${
                          errors.email ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter your email address"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${
                          errors.phone ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="+234 XXX XXX XXXX"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inquiryType" className="block text-sm font-medium text-gray-700 mb-2">
                        Inquiry Type *
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${
                          errors.inquiryType ? 'border-red-500' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select inquiry type</option>
                        <option value="property-search">Property Search</option>
                        <option value="list-property">List My Property</option>
                        <option value="technical-support">Technical Support</option>
                        <option value="billing">Billing & Payments</option>
                        <option value="partnership">Partnership</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.inquiryType && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.inquiryType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${
                        errors.subject ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Brief description of your inquiry"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none ${
                        errors.message ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Tell us more about how we can help you..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 px-6 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 flex items-center justify-center space-x-2 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Office Locations */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Offices</h2>
              <p className="text-gray-600 mb-8">
                Visit us at any of our offices across Nigeria. Our friendly team is ready to assist you in person.
              </p>

              <div className="space-y-6">
                {offices.map((office, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                      <MapPin className="w-5 h-5 text-emerald-600 mr-2" />
                      {office.city} Office
                    </h3>
                    
                    <div className="space-y-3 text-gray-600">
                      <p className="flex items-start">
                        <span className="font-medium w-20 flex-shrink-0">Address:</span>
                        <span>{office.address}</span>
                      </p>
                      
                      <p className="flex items-center">
                        <Phone className="w-4 h-4 mr-2 text-emerald-600" />
                        <span className="font-medium w-16">Phone:</span>
                        <a href={`tel:${office.phone}`} className="text-emerald-600 hover:underline">
                          {office.phone}
                        </a>
                      </p>
                      
                      <p className="flex items-center">
                        <Mail className="w-4 h-4 mr-2 text-emerald-600" />
                        <span className="font-medium w-16">Email:</span>
                        <a href={`mailto:${office.email}`} className="text-emerald-600 hover:underline">
                          {office.email}
                        </a>
                      </p>
                      
                      <p className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-emerald-600" />
                        <span className="font-medium w-16">Hours:</span>
                        <span>{office.hours}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Find quick answers to common questions about Veranda
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${
                    expandedFAQ === index ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {expandedFAQ === index && (
                  <div className="px-6 pb-4 border-t border-gray-100">
                    <p className="text-gray-600 leading-relaxed pt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Still have questions? We&apos;re here to help!
            </p>
            <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
              Contact Support
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}