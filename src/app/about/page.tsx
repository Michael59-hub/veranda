"use client";
import React, { JSX, useState } from 'react';
import { MapPin, Menu, X, Shield, Award, Heart, Globe, CheckCircle, Quote } from 'lucide-react';
import Image from 'next/image';

interface Stat {
  number: string;
  label: string;
}

interface Value {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

interface Milestone {
  year: string;
  title: string;
  description: string;
}

export default function AboutPage(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const stats: Stat[] = [
    { number: '50,000+', label: 'Happy Customers' },
    { number: '15,000+', label: 'Verified Properties' },
    { number: '25+', label: 'Cities Covered' },
    { number: '99.5%', label: 'Customer Satisfaction' }
  ];

  const values: Value[] = [
    {
      icon: <Shield className="w-8 h-8 text-emerald-600" />,
      title: "Trust & Safety",
      description: "We prioritize the safety and security of every transaction, ensuring all properties are verified and legitimate."
    },
    {
      icon: <Heart className="w-8 h-8 text-emerald-600" />,
      title: "Customer First",
      description: "Our customers are at the heart of everything we do. We're committed to providing exceptional service and support."
    },
    {
      icon: <Globe className="w-8 h-8 text-emerald-600" />,
      title: "Accessibility",
      description: "Making quality housing accessible to everyone across Nigeria, regardless of location or budget."
    },
    {
      icon: <Award className="w-8 h-8 text-emerald-600" />,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our platform, from user experience to customer service."
    }
  ];

  const team: TeamMember[] = [
    {
      name: "Adebola Adeyemi",
      role: "Founder & CEO",
      bio: "Former real estate executive with 15+ years of experience in Nigerian property markets.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Kemi Ogunbanjo",
      role: "Head of Operations",
      bio: "Expert in property verification and customer experience with a background in hospitality.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Chuka Nnadi",
      role: "Chief Technology Officer",
      bio: "Tech innovator focused on building scalable platforms that solve real-world problems.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Fatima Ibrahim",
      role: "Head of Customer Success",
      bio: "Passionate about ensuring every customer finds their perfect home with outstanding support.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
    }
  ];

  const milestones: Milestone[] = [
    {
      year: "2022",
      title: "The Beginning",
      description: "Veranda was founded with a vision to revolutionize the Nigerian rental market."
    },
    {
      year: "2023",
      title: "Major Cities Launch",
      description: "Expanded to Lagos, Abuja, and Port Harcourt with 5,000+ verified properties."
    },
    {
      year: "2024",
      title: "Nationwide Growth",
      description: "Reached 15,000+ properties across 25+ Nigerian cities and towns."
    },
    {
      year: "2025",
      title: "Innovation Continues",
      description: "Launched advanced search features and mobile app with 50,000+ active users."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              About 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                Veranda
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
              We&apos;re on a mission to make finding and renting homes in Nigeria as simple, 
              safe, and transparent as possible. Every Nigerian deserves a place to call home.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-emerald-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Veranda was born from a simple frustration: finding quality, affordable housing 
                  in Nigeria was unnecessarily difficult and often unsafe. Our founders experienced 
                  firsthand the challenges of navigating unreliable listings, unverified properties, 
                  and complex rental processes.
                </p>
                <p>
                  In 2022, we set out to change this. We believed that technology could bridge the 
                  gap between property seekers and quality housing, creating a transparent, efficient, 
                  and trustworthy platform that serves all Nigerians.
                </p>
                <p>
                  Today, we&apos;re proud to be Nigeria&apos;s fastest-growing property rental platform, 
                  helping thousands of people find their perfect homes while supporting property 
                  owners in reaching genuine tenants.
                </p>
              </div>
              <div className="mt-8 flex items-center space-x-4">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
                <span className="text-gray-700 font-medium">Trusted by 50,000+ Nigerians</span>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white">
                <Quote className="w-12 h-12 text-emerald-200 mb-6" />
                <blockquote className="text-xl leading-relaxed mb-6">
                  &quot;We believe every Nigerian deserves access to safe, quality housing. 
                  Our mission is to make the journey from searching to settling as 
                  seamless as possible.&quot;
                </blockquote>
                <cite className="text-emerald-200">— Adebola Adeyemi, Founder & CEO</cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Veranda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Key milestones in our mission to transform Nigerian real estate
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-500 to-teal-600 rounded-full"></div>
            
            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                      <div className="text-emerald-600 font-bold text-lg mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate people behind Veranda&apos;s success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <Image 
                    src={member.image} 
                    alt={member.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-emerald-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Join Our Mission</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Whether you&apos;re looking for your next home or want to list your property, 
            be part of the Veranda community today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Find Your Home
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors">
              List Your Property
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  );
}