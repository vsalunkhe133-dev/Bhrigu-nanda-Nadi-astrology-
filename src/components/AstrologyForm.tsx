import React, { useState } from 'react';
import { Sparkles, MapPin, Calendar, Clock, User, HelpCircle } from 'lucide-react';
import { UserDetails } from '../types';

interface Props {
  onSubmit: (details: UserDetails) => void;
  isLoading: boolean;
}

export function AstrologyForm({ onSubmit, isLoading }: Props) {
  const [formData, setFormData] = useState<UserDetails>({
    name: '',
    dob: '',
    time: '',
    place: '',
    query: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-orange-50/90 backdrop-blur-sm border border-orange-200 shadow-xl rounded-2xl p-6 md:p-8 w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-orange-800 mb-2 font-serif">तुमची माहिती द्या</h2>
        <p className="text-orange-600/80">अचूक मार्गदर्शन मिळवण्यासाठी खालील माहिती भरा.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-orange-900">
              <User className="w-4 h-4 mr-2 text-orange-600" /> संपूर्ण नाव *
            </label>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
              placeholder="उदा. रमेश पाटील"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-orange-900">
              <MapPin className="w-4 h-4 mr-2 text-orange-600" /> जन्मस्थान *
            </label>
            <input
              required
              type="text"
              name="place"
              value={formData.place}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
              placeholder="उदा. पुणे, महाराष्ट्र"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-orange-900">
              <MapPin className="w-4 h-4 mr-2 text-orange-600" /> अक्षांश (पर्यायी)
            </label>
            <input
              type="text"
              name="latitude"
              value={formData.latitude || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
              placeholder="उदा. 18.5204"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-orange-900">
              <MapPin className="w-4 h-4 mr-2 text-orange-600" /> रेखांश (पर्यायी)
            </label>
            <input
              type="text"
              name="longitude"
              value={formData.longitude || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
              placeholder="उदा. 73.8567"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-orange-900">
              <Calendar className="w-4 h-4 mr-2 text-orange-600" /> जन्मतारीख *
            </label>
            <input
              required
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-orange-900"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-orange-900">
              <Clock className="w-4 h-4 mr-2 text-orange-600" /> जन्मवेळ (असल्यास)
            </label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-orange-900"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-orange-200">
          <p className="text-sm font-medium text-orange-800 mb-4">अधिक अचूक माहितीसाठी (माहित असल्यास भरा):</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-orange-900">
                रास (पर्यायी)
              </label>
              <input
                type="text"
                name="rashi"
                value={formData.rashi || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                placeholder="उदा. मेष"
              />
            </div>
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-orange-900">
                लग्न (पर्यायी)
              </label>
              <input
                type="text"
                name="lagna"
                value={formData.lagna || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                placeholder="उदा. वृषभ"
              />
            </div>
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-orange-900">
                नक्षत्र (पर्यायी)
              </label>
              <input
                type="text"
                name="nakshatra"
                value={formData.nakshatra || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                placeholder="उदा. अश्विनी"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-orange-900">
            <HelpCircle className="w-4 h-4 mr-2 text-orange-600" /> तुमचा प्रश्न किंवा अडचण (पर्यायी)
          </label>
          <textarea
            name="query"
            value={formData.query}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-2 bg-white border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none"
            placeholder="उदा. नोकरीत यश कधी मिळेल? किंवा लग्नात अडचणी येत आहेत..."
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-6 text-white bg-gradient-to-r from-orange-600 to-red-600 rounded-lg font-medium text-lg hover:from-orange-700 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center"
        >
          {isLoading ? (
            <span className="flex items-center animate-pulse">
              <Sparkles className="w-5 h-5 mr-2 animate-spin" />
              भविष्य पाहत आहे...
            </span>
          ) : (
            <span className="flex items-center">
              <Sparkles className="w-5 h-5 mr-2" />
              भविष्य जाणून घ्या
            </span>
          )}
        </button>
      </form>
    </div>
  );
}
