"use client";
import React, { JSX, useState } from 'react';
import { MapPin, Menu, X, Search, Filter, Grid, List, Heart, Star, Bed, Bath, Square, Camera, ChevronDown, SlidersHorizontal } from 'lucide-react';
import Image from 'next/image';

interface Property {
  id: string;
  title: string;
  location: string;
  city: string;
  price: number;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  rating: number;
  reviews: number;
  isVerified: boolean;
  isFavorite: boolean;
  amenities: string[];
  description: string;
}

interface FilterState {
  city: string;
  type: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  bathrooms: string;
}

export default function BrowsePage(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('newest');
  
  const [filters, setFilters] = useState<FilterState>({
    city: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: ''
  });

  const properties: Property[] = [
    {
      id: '1',
      title: 'Modern 2BR Apartment in Victoria Island',
      location: 'Victoria Island',
      city: 'Lagos',
      price: 1200000,
      type: 'Apartment',
      bedrooms: 2,
      bathrooms: 2,
      area: 85,
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop'
      ],
      rating: 4.8,
      reviews: 24,
      isVerified: true,
      isFavorite: false,
      amenities: ['WiFi', 'Parking', 'Security', 'Gym'],
      description: 'Luxurious apartment with stunning city views and modern amenities.'
    },
    {
      id: '2',
      title: 'Spacious 3BR House in Lekki',
      location: 'Lekki',
      city: 'Lagos',
      price: 2500000,
      type: 'House',
      bedrooms: 3,
      bathrooms: 3,
      area: 120,
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&h=400&fit=crop'
      ],
      rating: 4.9,
      reviews: 18,
      isVerified: true,
      isFavorite: true,
      amenities: ['WiFi', 'Parking', 'Garden', 'Security'],
      description: 'Beautiful house with private garden in a secure estate.'
    },
    {
      id: '3',
      title: 'Cozy 1BR Studio in Ikeja',
      location: 'Ikeja',
      city: 'Lagos',
      price: 800000,
      type: 'Studio',
      bedrooms: 1,
      bathrooms: 1,
      area: 45,
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop'
      ],
      rating: 4.6,
      reviews: 12,
      isVerified: true,
      isFavorite: false,
      amenities: ['WiFi', 'Parking', 'Security'],
      description: 'Perfect studio for young professionals, close to business district.'
    },
    {
      id: '4',
      title: 'Luxury 4BR Duplex in Gwarinpa',
      location: 'Gwarinpa',
      city: 'Abuja',
      price: 3200000,
      type: 'Duplex',
      bedrooms: 4,
      bathrooms: 4,
      area: 180,
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop'
      ],
      rating: 4.7,
      reviews: 31,
      isVerified: true,
      isFavorite: false,
      amenities: ['WiFi', 'Parking', 'Security', 'Pool', 'Gym'],
      description: 'Elegant duplex with premium finishes and excellent facilities.'
    },
    {
      id: '5',
      title: 'Affordable 2BR Flat in Wuse 2',
      location: 'Wuse 2',
      city: 'Abuja',
      price: 1500000,
      type: 'Flat',
      bedrooms: 2,
      bathrooms: 2,
      area: 90,
      images: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop'
      ],
      rating: 4.5,
      reviews: 19,
      isVerified: true,
      isFavorite: false,
      amenities: ['WiFi', 'Parking', 'Security'],
      description: 'Well-maintained flat in the heart of Abuja central business district.'
    },
    {
      id: '6',
      title: 'Executive 3BR Apartment in GRA',
      location: 'GRA',
      city: 'Port Harcourt',
      price: 1800000,
      type: 'Apartment',
      bedrooms: 3,
      bathrooms: 2,
      area: 110,
      images: [
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&h=400&fit=crop'
      ],
      rating: 4.6,
      reviews: 15,
      isVerified: true,
      isFavorite: true,
      amenities: ['WiFi', 'Parking', 'Security', 'Generator'],
      description: 'Premium apartment in the most prestigious area of Port Harcourt.'
    }
  ];

  const cities = ['Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan', 'Benin City'];
  const propertyTypes = ['Apartment', 'House', 'Duplex', 'Flat', 'Studio'];

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const toggleFavorite = (propertyId: string): void => {
    // Handle favorite toggle
    console.log('Toggle favorite for property:', propertyId);
  };

  const handleFilterChange = (key: keyof FilterState, value: string): void => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = (): void => {
    setFilters({
      city: '',
      type: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: ''
    });
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      

      {/* Header Section */}
      <section className="pt-24 pb-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Browse 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                Properties
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover your perfect home from thousands of verified properties across Nigeria
            </p>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search Input */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by location, property type, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>Filters</span>
              </button>

              {/* View Toggle */}
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 ${viewMode === 'grid' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-gray-50'} rounded-l-lg transition-colors`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 ${viewMode === 'list' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-gray-50'} rounded-r-lg transition-colors`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <select
                    value={filters.city}
                    onChange={(e) => handleFilterChange('city', e.target.value)}
                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">All Cities</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>

                  <select
                    value={filters.type}
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">Property Type</option>
                    {propertyTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>

                  <select
                    value={filters.bedrooms}
                    onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">Bedrooms</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>

                  <select
                    value={filters.bathrooms}
                    onChange={(e) => handleFilterChange('bathrooms', e.target.value)}
                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">Bathrooms</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>

                  <select
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">Min Price</option>
                    <option value="500000">₦500k</option>
                    <option value="1000000">₦1M</option>
                    <option value="2000000">₦2M</option>
                    <option value="3000000">₦3M</option>
                  </select>

                  <button
                    onClick={clearFilters}
                    className="px-4 py-3 text-emerald-600 border border-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {properties.length} Properties Found
              </h2>
              <p className="text-gray-600">Showing verified properties across Nigeria</p>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Properties Grid */}
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {properties.map((property) => (
              <div key={property.id} className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden ${
                viewMode === 'list' ? 'flex' : ''
              }`}>
                {/* Property Image */}
                <div className={`relative ${
                  viewMode === 'list' ? 'w-80 flex-shrink-0' : 'aspect-[4/3]'
                } overflow-hidden`}>
                  <Image
                    src={property.images[0]}
                    alt={property.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Image Overlay Elements */}
                  <div className="absolute top-4 left-4 flex space-x-2">
                    {property.isVerified && (
                      <span className="bg-emerald-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Verified
                      </span>
                    )}
                    <span className="bg-gray-900/80 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                      <Camera className="w-3 h-3" />
                      <span>{property.images.length}</span>
                    </span>
                  </div>
                  
                  <button
                    onClick={() => toggleFavorite(property.id)}
                    className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                  >
                    <Heart className={`w-5 h-5 ${property.isFavorite ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
                  </button>
                </div>

                {/* Property Details */}
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1 hover:text-emerald-600 cursor-pointer">
                        {property.title}
                      </h3>
                      <p className="text-gray-600 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {property.location}, {property.city}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-emerald-600">
                        {formatPrice(property.price)}
                      </div>
                      <div className="text-sm text-gray-500">per year</div>
                    </div>
                  </div>

                  {/* Property Stats */}
                  <div className="flex items-center space-x-4 mb-4 text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Bed className="w-4 h-4" />
                      <span className="text-sm">{property.bedrooms} bed</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Bath className="w-4 h-4" />
                      <span className="text-sm">{property.bathrooms} bath</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Square className="w-4 h-4" />
                      <span className="text-sm">{property.area} sqm</span>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-900 ml-1">
                        {property.rating}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      ({property.reviews} reviews)
                    </span>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {property.amenities.slice(0, 3).map((amenity, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                    {property.amenities.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{property.amenities.length - 3} more
                      </span>
                    )}
                  </div>

                  {viewMode === 'list' && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {property.description}
                    </p>
                  )}

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
                      View Details
                    </button>
                    <button className="px-4 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors font-medium">
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
              Load More Properties
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  );
}