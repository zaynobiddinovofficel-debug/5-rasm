import React, { useState } from 'react';
import VoiceFeedbackCard from '../components/feedback/VoiceFeedbackCard';

const Feedback = () => {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
      <h2 className="text-2xl font-display">Fikr-mulohaza</h2>
      <form onSubmit={submit} className="bg-white rounded-2xl border border-softgray/60 shadow-card p-4 space-y-3">
        <label className="text-sm font-semibold text-midnight">Baholash</label>
        <div className="flex gap-2 text-2xl">
          {['😞','😐','🙂','😋','😍'].map((e) => <button key={e} type="button" className="w-12 h-12 rounded-xl bg-mist">{e}</button>)}
        </div>
        <label className="text-sm font-semibold text-midnight">Izoh</label>
        <textarea className="w-full rounded-xl border border-softgray/60 p-3 bg-mist" rows="4" placeholder="Taom va xizmat haqida yozing"></textarea>
        <VoiceFeedbackCard />
        <button className="w-full px-4 py-3 rounded-full bg-midnight text-cream font-semibold">Yuborish</button>
        {sent && <p className="text-green-600 text-sm">Rahmat! Fikringiz yuborildi.</p>}
      </form>
    </div>
  );
};

export default Feedback;
