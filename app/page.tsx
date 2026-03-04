"use client";
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

// --- תדביק כאן את הכתובות שלך ---
const supabaseUrl = "https://jsysyemntrexxkezlpqp.supabase.co"; 
const supabaseAnonKey = "תדביק_כאן_את_המפתח_הארוך_שלך"; 
// ---------------------------------

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function TradingJournal() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);
    
    const tradeData = {
      instrument: formData.get('instrument'),
      session: formData.get('session'),
      direction: formData.get('direction'),
      entry: parseFloat(formData.get('entry') as string || "0"),
      stop: parseFloat(formData.get('stop') as string || "0"),
      target: parseFloat(formData.get('target') as string || "0"),
      risk_r: parseFloat(formData.get('risk_r') as string || "0"),
      result_r: parseFloat(formData.get('result_r') as string || "0"),
      day_type: formData.get('day_type'),
      setup_type: formData.get('setup_type'),
      quality_score: parseInt(formData.get('quality_score') as string || "5"),
      mental_state: formData.get('mental_state'),
      rules_followed: formData.get('rules_followed') === 'true',
      notes: formData.get('notes'),
    };

    const { error } = await supabase.from('trades').insert([tradeData]);

    setLoading(false);
    if (error) {
      setMessage("❌ Error: " + error.message);
    } else {
      setMessage("✅ TRADE RECORDED");
      e.target.reset();
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-black p-8 font-sans selection:bg-black selection:text-white">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16 flex justify-between items-end border-b border-black pb-8">
          <div>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic">The Disciplined Trader</h1>
            <p className="text-gray-400 text-[10px] tracking-[0.4em] mt-2 font-bold">100 DAYS DISCIPLINE PROJECT / v2.0</p>
          </div>
          <div className="text-right">
            <span className="text-black text-[12px] font-bold border-2 border-black px-3 py-1 uppercase tracking-tighter">
              Avi.n System
            </span>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          
          {/* Section 1: Market Context */}
          <div className="space-y-8">
            <h2 className="text-black text-[12px] font-black uppercase tracking-widest border-b-2 border-black inline-block pb-1">01 Market Context</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Instrument</label>
                <select name="instrument" className="w-full bg-transparent border-b-2 border-gray-200 py-2 outline-none focus:border-black transition-colors font-bold appearance-none">
                  <option value="MNQ">MNQ (Micro Nasdaq)</option>
                  <option value="NQ">NQ (E-mini Nasdaq)</option>
                  <option value="MGC">MGC (Micro Gold)</option>
                  <option value="GC">GC (Gold)</option>
                  <option value="CL">CL (Crude Oil)</option>
                  <option value="SL">SL (Silver)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Session</label>
                <select name="session" className="w-full bg-transparent border-b-2 border-gray-200 py-2 outline-none focus:border-black transition-colors font-bold appearance-none">
                  <option value="Asia">Asia</option>
                  <option value="London">London</option>
                  <option value="NY Open">NY Open</option>
                  <option value="NY Lunch">NY Lunch</option>
                  <option value="Power Hour">Power Hour</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400">Day Type Structure</label>
              <select name="day_type" className="w-full bg-transparent border-b-2 border-gray-200 py-2 outline-none focus:border-black transition-colors font-bold appearance-none">
                <option value="Trend">Trend Day</option>
                <option value="Balance">Balance / Range</option>
                <option value="Double Distribution">Double Distribution</option>
                <option value="Neutral Extreme">Neutral Extreme</option>
                <option value="Failed Auction">Failed Auction Day</option>
              </select>
            </div>
          </div>

          {/* Section 2: Execution Details */}
          <div className="space-y-8">
            <h2 className="text-black text-[12px] font-black uppercase tracking-widest border-b-2 border-black inline-block pb-1">02 Execution</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Setup Strategy</label>
                <select name="setup_type" className="w-full bg-transparent border-b-2 border-gray-200 py-2 outline-none focus:border-black transition-colors font-bold appearance-none">
                  <option value="Absorption">Absorption</option>
                  <option value="Failed Auction">Failed Auction</option>
                  <option value="LVN Reclaim">LVN Reclaim</option>
                  <option value="Delta Trap">Delta Trap</option>
                  <option value="VBP Pattern">VBP (b/p Pattern)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Direction</label>
                <select name="direction" className="w-full bg-transparent border-b-2 border-gray-200 py-2 outline-none focus:border-black transition-colors font-bold appearance-none">
                  <option value="Long" className="text-green-600">LONG</option>
                  <option value="Short" className="text-red-600">SHORT</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400">RISK R</label>
                <input name="risk_r" type="number" step="0.1" placeholder="1.0" className="w-full bg-transparent border-b-2 border-gray-200 py-2 outline-none focus:border-black font-bold" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400">RESULT R</label>
                <input name="result_r" type="number" step="0.1" placeholder="0.0" className="w-full bg-transparent border-b-2 border-gray-200 py-2 outline-none focus:border-black font-black text-lg" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400">QUALITY</label>
                <input name="quality_score" type="number" min="1" max="5" defaultValue="5" className="w-full bg-transparent border-b-2 border-gray-200 py-2 outline-none focus:border-black font-bold" />
              </div>
            </div>
          </div>

          {/* Section 3: Psychology */}
          <div className="space-y-8 md:col-span-2 bg-gray-50 p-8 border-t-4 border-black">
            <h2 className="text-black text-[12px] font-black uppercase tracking-widest">03 Psychology & Logic</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Mental State</label>
                <select name="mental_state" className="w-full bg-transparent border-b-2 border-black py-2 outline-none font-bold appearance-none">
                  <option value="Focused">Focused / Flow</option>
                  <option value="Calm">Calm</option>
                  <option value="FOMO">FOMO / Chasing</option>
                  <option value="Revenge">Revenge Mode</option>
                  <option value="Hesitation">Hesitation</option>
                </select>
              </div>
              <div className="space-y-2 flex flex-col justify-center items-center">
                <label className="text-[10px] font-bold uppercase text-gray-400 mb-4">Rules Followed?</label>
                <div className="flex gap-8 font-black text-sm">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="rules_followed" value="true" defaultChecked className="accent-black w-4 h-4" /> 
                    <span className="group-hover:underline">YES</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="rules_followed" value="false" className="accent-black w-4 h-4" /> 
                    <span className="group-hover:underline">NO</span>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Brief Notes</label>
                <textarea name="notes" placeholder="Why this trade? Market context..." rows={1} className="w-full bg-transparent border-b-2 border-black py-2 outline-none resize-none font-medium"></textarea>
              </div>
            </div>
          </div>

          <button disabled={loading} className="md:col-span-2 bg-black text-white py-6 uppercase tracking-[0.5em] text-[14px] font-black hover:bg-gray-800 transition-all active:scale-[0.98] disabled:bg-gray-400 shadow-2xl">
            {loading ? "DATA CRUNCHING..." : "COMMIT TO PERMANENT RECORD"}
          </button>
        </form>
        
        {message && <div className="mt-12 text-center text-[12px] font-black tracking-[0.2em] uppercase py-6 border-4 border-black animate-pulse bg-white">{message}</div>}
      </div>
    </div>
  );
}