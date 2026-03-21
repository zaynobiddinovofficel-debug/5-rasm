import React from 'react';

const VoiceFeedbackCard = () => (
  <div className="rounded-2xl border border-softgray/60 bg-white shadow-card p-4 flex items-center gap-3">
    <div className="w-12 h-12 rounded-full bg-amber/20 text-amber flex items-center justify-center font-semibold">🎤</div>
    <div>
      <p className="font-semibold text-midnight">Ovozli fikr</p>
      <p className="text-sm text-gray-500">Boshlash uchun ushlab turing</p>
    </div>
    <button className="ml-auto px-4 py-2 rounded-full bg-midnight text-cream">Boshlash</button>
  </div>
);

export default VoiceFeedbackCard;
