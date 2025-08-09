"use client";
import React, { useState, ChangeEvent, JSX } from 'react';
import { 
  Upload, 
  MapPin, 
  Home, 
  Bed, 
  Bath, 
  Car, 
  Wifi, 
  Tv, 
  Coffee, 
  Wind, 
  Camera,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  Check
} from 'lucide-react';
import Image from 'next/image';

// Type definitions
interface UploadedImage {
  id: number;
  file: File;
  url: string;
}

interface PropertyFormData {
  title: string;
  description: string;
  propertyType: string;
  state: string;
  city: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  parking: boolean;
  pricePerNight: string;
  cleaningFee: string;
  amenities: string[];
  checkIn: string;
  checkOut: string;
  minimumStay: number;
  rules: string[];
}

interface PropertyType {
  id: string;
  name: string;
  icon: React.ReactNode;
}

interface Amenity {
  id: string;
  name: string;
  icon: React.ReactNode;
}

interface Step {
  id: number;
  name: string;
  description: string;
}

type FormField = keyof PropertyFormData;

export default function ListPropertyPage(): JSX.Element {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [formData, setFormData] = useState<PropertyFormData>({
    // Basic Info
    title: '',
    description: '',
    propertyType: '',
    
    // Location
    state: '',
    city: '',
    address: '',
    
    // Property Details
    bedrooms: 1,
    bathrooms: 1,
    guests: 1,
    parking: false,
    
    // Pricing
    pricePerNight: '',
    cleaningFee: '',
    
    // Amenities
    amenities: [],
    
    // House Rules
    checkIn: '15:00',
    checkOut: '11:00',
    minimumStay: 1,
    rules: []
  });

  const nigerianStates: string[] = [
    'Lagos', 'Abuja', 'Rivers', 'Kano', 'Oyo', 'Delta', 'Ondo', 'Edo', 
    'Anambra', 'Kaduna', 'Plateau', 'Cross River', 'Enugu'
  ];

  const propertyTypes: PropertyType[] = [
    { id: 'apartment', name: 'Apartment', icon: <Home className="w-5 h-5" /> },
    { id: 'house', name: 'House', icon: <Home className="w-5 h-5" /> },
    { id: 'duplex', name: 'Duplex', icon: <Home className="w-5 h-5" /> },
    { id: 'flat', name: 'Flat', icon: <Home className="w-5 h-5" /> },
    { id: 'studio', name: 'Studio', icon: <Home className="w-5 h-5" /> }
  ];

  const availableAmenities: Amenity[] = [
    { id: 'wifi', name: 'WiFi', icon: <Wifi className="w-5 h-5" /> },
    { id: 'tv', name: 'TV', icon: <Tv className="w-5 h-5" /> },
    { id: 'kitchen', name: 'Kitchen', icon: <Coffee className="w-5 h-5" /> },
    { id: 'ac', name: 'Air Conditioning', icon: <Wind className="w-5 h-5" /> },
    { id: 'parking', name: 'Parking', icon: <Car className="w-5 h-5" /> },
    { id: 'pool', name: 'Swimming Pool', icon: <Home className="w-5 h-5" /> }
  ];

  const steps: Step[] = [
    { id: 1, name: 'Basic Info', description: 'Tell us about your property' },
    { id: 2, name: 'Location', description: 'Where is it located?' },
    { id: 3, name: 'Details', description: 'Property specifications' },
    { id: 4, name: 'Photos', description: 'Show your space' },
    { id: 5, name: 'Amenities', description: 'What do you offer?' },
    { id: 6, name: 'Pricing', description: 'Set your rates' },
    { id: 7, name: 'Rules', description: 'House rules & policies' }
  ];

  const handleInputChange = <T extends FormField>(
    field: T, 
    value: PropertyFormData[T]
  ): void => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAmenityToggle = (amenityId: string): void => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter(id => id !== amenityId)
        : [...prev.amenities, amenityId]
    }));
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>): void => {
    if (!e.target.files) return;
    
    const files = Array.from(e.target.files);
    const newImages: UploadedImage[] = files.map(file => ({
      id: Date.now() + Math.random(),
      file,
      url: URL.createObjectURL(file)
    }));
    setUploadedImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (imageId: number): void => {
    setUploadedImages(prev => prev.filter(img => img.id !== imageId));
  };

  const nextStep = (): void => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = (): void => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>, field: FormField): void => {
    handleInputChange(field, e.target.value as PropertyFormData[typeof field]);
  };

  const handleInputFieldChange = (e: ChangeEvent<HTMLInputElement>, field: FormField): void => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    handleInputChange(field, value as PropertyFormData[typeof field]);
  };

  const handleTextareaChange = (e: ChangeEvent<HTMLTextAreaElement>, field: FormField): void => {
    handleInputChange(field, e.target.value as PropertyFormData[typeof field]);
  };

  const handleNumberIncrement = (field: FormField, min: number = 1): void => {
    const currentValue = formData[field] as number;
    handleInputChange(field, (currentValue + 1) as PropertyFormData[typeof field]);
  };

  const handleNumberDecrement = (field: FormField, min: number = 1): void => {
    const currentValue = formData[field] as number;
    handleInputChange(field, Math.max(min, currentValue - 1) as PropertyFormData[typeof field]);
  };

  const renderStepContent = (): JSX.Element => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Property Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputFieldChange(e, 'title')}
                placeholder="e.g., Beautiful 2-bedroom apartment in Victoria Island"
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Property Type
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {propertyTypes.map((type: PropertyType) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleInputChange('propertyType', type.id)}
                    className={`p-4 border rounded-lg flex flex-col items-center space-y-2 transition-all ${
                      formData.propertyType === type.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-300 hover:border-emerald-300'
                    }`}
                  >
                    {type.icon}
                    <span className="text-sm font-medium">{type.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleTextareaChange(e, 'description')}
                rows={4}
                placeholder="Describe your property, its unique features, and what makes it special..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => handleSelectChange(e, 'state')}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select a state</option>
                  {nigerianStates.map((state: string) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City/LGA
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleInputFieldChange(e, 'city')}
                  placeholder="e.g., Ikeja, Victoria Island"
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Address
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => handleTextareaChange(e, 'address')}
                rows={3}
                placeholder="Enter the complete address of your property"
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            <div className="bg-emerald-50 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-emerald-800">Location Privacy</h4>
                  <p className="text-sm text-emerald-700 mt-1">
                    Your exact address will only be shared with confirmed guests after booking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 mt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bedrooms
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => handleNumberDecrement('bedrooms', 1)}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-8 text-center">{formData.bedrooms}</span>
                  <button
                    type="button"
                    onClick={() => handleNumberIncrement('bedrooms')}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bathrooms
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => handleNumberDecrement('bathrooms', 1)}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-8 text-center">{formData.bathrooms}</span>
                  <button
                    type="button"
                    onClick={() => handleNumberIncrement('bathrooms')}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Guests
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => handleNumberDecrement('guests', 1)}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-8 text-center">{formData.guests}</span>
                  <button
                    type="button"
                    onClick={() => handleNumberIncrement('guests')}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3 p-4 border rounded-lg">
                <Bed className="w-5 h-5 text-gray-600" />
                <span className="text-sm">{formData.bedrooms} Bedroom{formData.bedrooms > 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg">
                <Bath className="w-5 h-5 text-gray-600" />
                <span className="text-sm">{formData.bathrooms} Bathroom{formData.bathrooms > 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg">
                <Home className="w-5 h-5 text-gray-600" />
                <span className="text-sm">{formData.guests} Guest{formData.guests > 1 ? 's' : ''}</span>
              </div>
              <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer">
                <Car className="w-5 h-5 text-gray-600" />
                <span className="text-sm">Parking</span>
                <input
                  type="checkbox"
                  checked={formData.parking}
                  onChange={(e) => handleInputFieldChange(e, 'parking')}
                  className="ml-auto"
                />
              </label>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Photos</h3>
              <p className="text-gray-600 mb-6">Add photos to help guests get a better sense of your place. You can add up to 10 photos.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {uploadedImages.map((image: UploadedImage) => (
                <div key={image.id} className="relative group">
                  <Image
                    src={image.url}
                    alt="Property"
                    width={300}
                    height={200}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(image.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              {uploadedImages.length < 10 && (
                <label className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50 transition-colors">
                  <Camera className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-500">Add Photo</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Photo Tips</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Use natural lighting when possible</li>
                <li>• Show different angles of each room</li>
                <li>• Include photos of amenities and outdoor spaces</li>
                <li>• Make sure photos are clear and well-lit</li>
              </ul>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What amenities do you offer?</h3>
              <p className="text-gray-600 mb-6">Select all the amenities available to your guests.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {availableAmenities.map((amenity: Amenity) => (
                <button
                  key={amenity.id}
                  type="button"
                  onClick={() => handleAmenityToggle(amenity.id)}
                  className={`p-4 border rounded-lg flex items-center space-x-3 transition-all ${
                    formData.amenities.includes(amenity.id)
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : 'border-gray-300 hover:border-emerald-300'
                  }`}
                >
                  {amenity.icon}
                  <span className="text-sm font-medium">{amenity.name}</span>
                  {formData.amenities.includes(amenity.id) && (
                    <Check className="w-4 h-4 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Set Your Pricing</h3>
              <p className="text-gray-600 mb-6">You can always change your pricing later.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price per Night (₦)
                </label>
                <input
                  type="number"
                  value={formData.pricePerNight}
                  onChange={(e) => handleInputFieldChange(e, 'pricePerNight')}
                  placeholder="25000"
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cleaning Fee (₦) - Optional
                </label>
                <input
                  type="number"
                  value={formData.cleaningFee}
                  onChange={(e) => handleInputFieldChange(e, 'cleaningFee')}
                  placeholder="5000"
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="bg-emerald-50 p-4 rounded-lg">
              <h4 className="font-medium text-emerald-800 mb-2">Pricing Tips</h4>
              <ul className="text-sm text-emerald-700 space-y-1">
                <li>• Research similar properties in your area</li>
                <li>• Consider seasonal pricing adjustments</li>
                <li>• Factor in your cleaning and maintenance costs</li>
                <li>• Start competitive and adjust based on demand</li>
              </ul>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">House Rules & Policies</h3>
              <p className="text-gray-600 mb-6">Set clear expectations for your guests.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Check-in Time
                </label>
                <input
                  type="time"
                  value={formData.checkIn}
                  onChange={(e) => handleInputFieldChange(e, 'checkIn')}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Check-out Time
                </label>
                <input
                  type="time"
                  value={formData.checkOut}
                  onChange={(e) => handleInputFieldChange(e, 'checkOut')}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Stay (nights)
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => handleNumberDecrement('minimumStay', 1)}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-8 text-center">{formData.minimumStay}</span>
                  <button
                    type="button"
                    onClick={() => handleNumberIncrement('minimumStay')}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional House Rules
              </label>
              <textarea
                rows={4}
                placeholder="e.g., No smoking, No parties, Quiet hours after 10 PM..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      default:
        return <div>Invalid step</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">List Your Property</h1>
          <p className="text-gray-600">Join thousands of hosts earning on Veranda</p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            {steps.map((step: Step, index: number) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.id 
                    ? 'bg-emerald-600 border-emerald-600 text-white' 
                    : 'border-gray-300 text-gray-500'
                }`}>
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-semibold">{step.id}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 mx-2 ${
                    currentStep > step.id ? 'bg-emerald-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              {steps.find((s: Step) => s.id === currentStep)?.name}
            </h2>
            <p className="text-gray-600">
              {steps.find((s: Step) => s.id === currentStep)?.description}
            </p>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
              currentStep === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <div className="text-sm text-gray-500">
            Step {currentStep} of {steps.length}
          </div>

          {currentStep === steps.length ? (
            <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300">
              Submit Listing
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="flex items-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
            >
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}