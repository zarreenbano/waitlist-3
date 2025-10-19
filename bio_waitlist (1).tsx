import React, { useState } from 'react';
import { Users, Star, CheckCircle, TrendingUp, Sparkles } from 'lucide-react';

interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  profession: string;
  reason: string;
  timestamp: number;
  score: number;
  position: number;
}

const BioAdaptiveWaitlist = () => {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    profession: '',
    reason: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Bio-adaptive algorithm for intelligent prioritization
  const calculateBioScore = (
    profession: string,
    reason: string,
    timestamp: number
  ): number => {
    let score = 0;

    // Professional relevance (0-40 points)
    const highPriority = ['founder', 'ceo', 'cto', 'engineer', 'developer', 'architect', 'designer'];
    const medPriority = ['manager', 'lead', 'director', 'product', 'analyst'];
    const profLower = profession.toLowerCase();
    
    if (highPriority.some(p => profLower.includes(p))) {
      score += 40;
    } else if (medPriority.some(p => profLower.includes(p))) {
      score += 28;
    } else {
      score += 15;
    }

    // Reason depth and quality (0-35 points)
    const reasonLength = reason.trim().length;
    if (reasonLength > 140) score += 35;
    else if (reasonLength > 90) score += 26;
    else if (reasonLength > 50) score += 18;
    else if (reasonLength > 25) score += 10;
    else score += 5;

    // Keyword intent matching (0-20 points)
    const keywords = [
      'build', 'create', 'launch', 'scale', 'team', 
      'product', 'startup', 'business', 'innovate', 'urgent'
    ];
    const reasonLower = reason.toLowerCase();
    const matchCount = keywords.filter(k => reasonLower.includes(k)).length;
    score += Math.min(matchCount * 3, 20);

    // Early adopter bonus (0-5 points)
    const hoursActive = (Date.now() - timestamp) / (1000 * 60 * 60);
    score += Math.max(5 - hoursActive * 0.12, 0);

    return Math.round(score);
  };

  const handleJoinWaitlist = () => {
    if (!formData.name || !formData.email || !formData.profession || !formData.reason) {
      alert('Please complete all fields');
      return;
    }

    const timestamp = Date.now();
    const score = calculateBioScore(formData.profession, formData.reason, timestamp);
    
    const newEntry: WaitlistEntry = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      timestamp,
      score,
      position: 0
    };

    const updatedEntries = [...entries, newEntry]
      .sort((a, b) => b.score - a.score)
      .map((entry, idx) => ({ ...entry, position: idx + 1 }));

    setEntries(updatedEntries);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-6 shadow-md bg-gradient-to-br from-stone-100 to-stone-200">
            <Sparkles className="w-10 h-10 text-black" />
          </div>
          <h1 className="text-6xl font-bold text-black mb-4">Join the Waitlist</h1>
          <p className="text-xl text-stone-600">Bio-adaptive algorithm for intelligent queue management</p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-stone-200 mb-10">
          <div className="space-y-7">
            
            <div>
              <label className="block text-sm font-bold text-black mb-3">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-6 py-4 bg-stone-50 border-2 border-stone-200 rounded-2xl text-black placeholder-stone-400 focus:bg-white focus:border-black focus:outline-none transition-all"
                placeholder="Jane Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-black mb-3">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-6 py-4 bg-stone-50 border-2 border-stone-200 rounded-2xl text-black placeholder-stone-400 focus:bg-white focus:border-black focus:outline-none transition-all"
                placeholder="jane@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-black mb-3">
                Professional Role
              </label>
              <input
                type="text"
                value={formData.profession}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                className="w-full px-6 py-4 bg-stone-50 border-2 border-stone-200 rounded-2xl text-black placeholder-stone-400 focus:bg-white focus:border-black focus:outline-none transition-all"
                placeholder="Software Engineer"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-black mb-3">
                Why do you want early access?
              </label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                rows={5}
                className="w-full px-6 py-4 bg-stone-50 border-2 border-stone-200 rounded-2xl text-black placeholder-stone-400 focus:bg-white focus:border-black focus:outline-none transition-all resize-none"
                placeholder="Tell us about your use case and what you're planning to build..."
              />
            </div>

            <button
              onClick={handleJoinWaitlist}
              className="w-full bg-gradient-to-r from-black to-stone-800 text-white py-5 px-8 rounded-2xl font-bold text-lg hover:from-stone-900 hover:to-black transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              Request Early Access
            </button>
          </div>

          {isSubmitted && (
            <div className="mt-8 p-6 bg-gradient-to-r from-stone-50 to-stone-100 border-2 border-stone-200 rounded-2xl flex items-center gap-4">
              <CheckCircle className="w-7 h-7 text-black flex-shrink-0" />
              <p className="text-black font-semibold text-lg">
                Successfully added! Check your position in the queue below.
              </p>
            </div>
          )}
        </div>

        {/* Priority Queue Display */}
        {entries.length > 0 && (
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-stone-200">
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-gradient-to-br from-stone-100 to-stone-200 rounded-xl shadow-sm">
                <TrendingUp className="w-7 h-7 text-black" />
              </div>
              <h2 className="text-3xl font-bold text-black">Priority Queue</h2>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-6 bg-stone-50 border-2 border-stone-200 rounded-2xl hover:bg-white hover:border-black transition-all"
                >
                  <div className="flex items-center gap-5 flex-1 min-w-0">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-black to-stone-800 rounded-2xl flex items-center justify-center shadow-md">
                      <span className="text-white font-bold text-xl">
                        {entry.position}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-black truncate text-xl">{entry.name}</p>
                      <p className="text-sm text-stone-600 truncate mt-1">{entry.profession}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <div className="px-5 py-2 bg-stone-200 rounded-full border-2 border-stone-300">
                      <span className="text-sm font-bold text-black">
                        {entry.score} pts
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-gradient-to-r from-stone-50 to-stone-100 rounded-2xl border-2 border-stone-200">
              <div className="flex items-center justify-center gap-3 text-stone-700">
                <Users className="w-6 h-6" />
                <p className="font-bold text-lg">
                  {entries.length} {entries.length === 1 ? 'person' : 'people'} on the waitlist
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BioAdaptiveWaitlist;