import React from 'react';
import { Power, Sliders, Calendar, Bluetooth, Check, RefreshCw, Plus, Trash2, Clock } from 'lucide-react';
import { ActiveSchedule, Product } from '../types';
import { PRODUCTS } from '../data';

interface SenzaSimulatorProps {
  colognesList: Product[];
}

export default function SenzaSimulator({ colognesList }: SenzaSimulatorProps) {
  // Diffuser State
  const [powered, setPowered] = React.useState<boolean>(true);
  const [intensity, setIntensity] = React.useState<number>(65);
  const [activeSlot, setActiveSlot] = React.useState<'slotA' | 'slotB'>('slotA');
  const [bluetoothConnected, setBluetoothConnected] = React.useState<boolean>(true);
  
  // Refill slots
  const [slotA, setSlotA] = React.useState<Product>(PRODUCTS[0]); // Aventus Inspired
  const [slotB, setSlotB] = React.useState<Product>(PRODUCTS[1]); // Green Irish Tweed

  // Custom Time Scheduling list
  const [schedules, setSchedules] = React.useState<ActiveSchedule[]>([
    { id: '1', name: 'Morning Focus Accord', startTime: '08:00', endTime: '10:30', intensity: 75, enabled: true },
    { id: '2', name: 'Evening Ambient Lounge', startTime: '18:15', endTime: '21:00', intensity: 50, enabled: true },
  ]);

  // Schedulers Input
  const [newSchedName, setNewSchedName] = React.useState<string>('Custom Scent Interval');
  const [newStartTime, setNewStartTime] = React.useState<string>('12:00');
  const [newEndTime, setNewEndTime] = React.useState<string>('14:30');
  const [newSchedIntensity, setNewSchedIntensity] = React.useState<number>(60);

  // Generate continuous mist particle elements for live vapor emission
  const renderMistParticles = () => {
    if (!powered) return null;
    const arrayCount = Math.floor(intensity / 13) + 2; // Particle density based on intensity setting
    const particles = Array.from({ length: arrayCount });
    
    // Scent color matches current cartridge
    const mistColor = activeSlot === 'slotA' 
      ? 'rgba(0, 6, 102, 0.45)'  // deep smoky blue
      : 'rgba(92, 77, 190, 0.45)'; // royal indigo-violet

    return (
      <div className="absolute inset-0 flex justify-center items-end pointer-events-none z-10">
        <div className="relative w-20 h-44 mb-32 flex justify-center">
          {particles.map((_, idx) => {
            const delay = idx * 0.4;
            const size = Math.random() * 24 + 14;
            const leftOffset = Math.random() * 40 - 20;
            return (
              <div
                key={idx}
                className="mist-particle absolute rounded-full"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  background: `radial-gradient(circle, ${mistColor} 0%, transparent 80%)`,
                  bottom: '10px',
                  left: `calc(50% + ${leftOffset}px - ${size/2}px)`,
                  animationDelay: `${delay}s`,
                  animationDuration: `${3.2 - (intensity / 100) * 1.2}s` // speed matches intensity
                }}
              />
            );
          })}
        </div>
      </div>
    );
  };

  const handleAddNewSched = (e: React.FormEvent) => {
    e.preventDefault();
    const newSchedule: ActiveSchedule = {
      id: Math.random().toString(),
      name: newSchedName,
      startTime: newStartTime,
      endTime: newEndTime,
      intensity: newSchedIntensity,
      enabled: true
    };
    setSchedules([...schedules, newSchedule]);
    setNewSchedName('Custom Scent Interval');
  };

  const deleteSchedule = (id: string) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  const toggleScheduleActive = (id: string) => {
    setSchedules(schedules.map(s => {
      if (s.id === id) {
        return { ...s, enabled: !s.enabled };
      }
      return s;
    }));
  };

  return (
    <section className="py-12 bg-surface ambient-glow overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="font-mono text-xs text-secondary tracking-[0.25em] uppercase block mb-3">Senza Connected Instrument</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-4">Senza Smart Control Panel</h2>
          <p className="font-sans text-on-surface-variant text-base md:text-lg">
            Simulate your app-connected Senza Diffuser. Program dual fragrance triggers, create custom schedule calendars, and experience real-time olfactory automation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Active 3D Canister Visualizer Frame - Left Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-card p-8 rounded-lg relative min-h-[500px] border border-outline-variant/50">
            
            {/* Status indicator pill */}
            <div className="flex justify-between items-center z-20">
              <div 
                className={`flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-wide uppercase transition-colors ${
                  bluetoothConnected 
                    ? 'bg-primary-fixed text-primary' 
                    : 'bg-outline-variant/30 text-outline'
                }`}
                onClick={() => setBluetoothConnected(!bluetoothConnected)}
                title="Click to toggle pairing simulator"
              >
                <Bluetooth className={`w-3.5 h-3.5 ${bluetoothConnected ? 'text-primary' : 'text-outline'}`} />
                {bluetoothConnected ? 'Senza Connected' : 'Senza Disconnected'}
              </div>

              {powered && bluetoothConnected && (
                <div className="text-[10px] font-mono text-secondary animate-pulse uppercase tracking-widest font-bold">
                  ● ATMOSPHERE ACTIVE
                </div>
              )}
            </div>

            {/* Twin Scent Release Vaporizer Chamber */}
            <div className="relative flex-1 flex items-center justify-center py-12">
              
              {/* Scent vapor system particles */}
              {bluetoothConnected && renderMistParticles()}

              {/* Physical diffuser cylinder graphic details */}
              <div className="relative w-44 hover:scale-102 transition-transform duration-500 duration-700">
                
                {/* Diffusion nozzle rings */}
                {powered && bluetoothConnected && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-1.5 bg-secondary-container/40 rounded-full blur-xs mx-auto animate-ping" />
                )}

                {/* Main physical casing container */}
                <div className="relative w-full aspect-[1/2] rounded-[36px] bg-gradient-to-b from-[#222222] via-[#111111] to-[#0d0d0d] shadow-2xl border-t-[8px] border-b-[8px] border-b-grey border-outline-variant overflow-hidden flex flex-col justify-between p-1 bg-opacity-95">
                  
                  {/* Top brushed aluminum ring */}
                  <div className="w-full h-8 bg-gradient-to-r from-silver via-[#eeeeee] to-silver rounded-t-[28px] border-b border-[#2d2d2d] flex items-center justify-center">
                    <div className="w-4 h-1.5 bg-black rounded-full" />
                  </div>

                  {/* Scent cartridge status display indicator strip */}
                  <div className="flex-1 flex flex-col justify-between items-center py-6 px-4">
                    
                    {/* Air release channel */}
                    <div className="w-0.5 h-12 bg-gradient-to-b from-primary/30 to-transparent" />

                    {/* Logo relief */}
                    <div className="text-center">
                      <span className="font-serif text-sm tracking-widest text-[#444444] uppercase block select-none">Notes</span>
                      <span className="font-mono text-[7px] text-[#2d2d2d] tracking-widest uppercase block select-none">INSTRUMENT</span>
                    </div>

                    {/* Active slot indicator lights */}
                    <div className="flex gap-4 p-2 bg-[#1c1c1c] rounded-full border border-white/5">
                      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center font-mono text-[8px] transition-all font-semibold ${
                        activeSlot === 'slotA' && powered
                          ? 'bg-primary text-white scale-110 shadow-sm'
                          : 'bg-[#2a2a2a] text-outline'
                      }`}>
                        A
                      </div>
                      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center font-mono text-[8px] transition-all font-semibold ${
                        activeSlot === 'slotB' && powered
                          ? 'bg-secondary text-white scale-110 shadow-sm'
                          : 'bg-[#2a2a2a] text-outline'
                      }`}>
                        B
                      </div>
                    </div>

                  </div>

                  {/* Bottom chrome floor ring */}
                  <div className="w-full h-8 bg-gradient-to-r from-[#d9d9d9] via-white to-[#d9d9d9] rounded-b-[28px] border-t border-[#1c1c1c]" />
                </div>

              </div>

            </div>

            {/* Quick Summary details */}
            <div className="bg-surface-container-low p-4 rounded-md border border-outline-variant/30 text-xs text-on-surface-variant font-mono space-y-1 z-20">
              <div className="flex justify-between">
                <span>CARTRIDGE A (Left):</span>
                <span className="font-bold text-primary">{slotA.name}</span>
              </div>
              <div className="flex justify-between">
                <span>CARTRIDGE B (Right):</span>
                <span className="font-bold text-secondary">{slotB.name}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-outline-variant/20 mt-1">
                <span>ACTIVE MIST PROFILE:</span>
                <span className="font-bold uppercase text-on-surface">
                  {powered && bluetoothConnected 
                    ? `${activeSlot === 'slotA' ? slotA.name : slotB.name}`
                    : 'STANDBY'}
                </span>
              </div>
            </div>

          </div>

          {/* Connected App Controller Console - Right Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Direct tactile dashboard panel */}
            <div className="glass-card p-6 rounded-lg space-y-6">
              
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase">AUTOMATION CONSOLE</span>
                
                {/* Physical Power switch */}
                <button
                  onClick={() => setPowered(!powered)}
                  disabled={!bluetoothConnected}
                  className={`w-12 h-12 rounded-full cursor-pointer flex items-center justify-center transition-all ${
                    !bluetoothConnected
                      ? 'bg-outline-variant/20 text-outline cursor-not-allowed'
                      : powered
                        ? 'bg-red-500 text-white shadow-md active:scale-95'
                        : 'bg-primary text-on-primary hover:bg-primary-container active:scale-95'
                  }`}
                  aria-label="Power Button"
                >
                  <Power className="w-5 h-5" />
                </button>
              </div>

              {/* Grid selectors (Active slot & Intensity) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-outline-variant/20">
                
                {/* Cartridge Slot selector buttons */}
                <div className="space-y-3">
                  <span className="font-mono text-[10px] font-bold text-outline-variant uppercase tracking-wider block">Chamber Cartridge Selector</span>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setActiveSlot('slotA')}
                      disabled={!powered || !bluetoothConnected}
                      className={`w-full py-3.5 px-4 rounded text-left flex justify-between items-center transition-all ${
                        activeSlot === 'slotA' && powered && bluetoothConnected
                          ? 'bg-primary text-on-primary font-bold shadow-sm'
                          : 'bg-white border border-outline-variant/40 text-on-surface-variant hover:border-outline'
                      } disabled:opacity-50`}
                    >
                      <div className="font-mono text-xs tracking-wider">
                        SLOT A: <span className="font-sans ml-1 text-sm">{slotA.name}</span>
                      </div>
                      {activeSlot === 'slotA' && powered && bluetoothConnected && <Check className="w-4 h-4" />}
                    </button>

                    <button
                      onClick={() => setActiveSlot('slotB')}
                      disabled={!powered || !bluetoothConnected}
                      className={`w-full py-3.5 px-4 rounded text-left flex justify-between items-center transition-all ${
                        activeSlot === 'slotB' && powered && bluetoothConnected
                          ? 'bg-secondary text-white font-bold shadow-sm'
                          : 'bg-white border border-outline-variant/40 text-on-surface-variant hover:border-outline'
                      } disabled:opacity-50`}
                    >
                      <div className="font-mono text-xs tracking-wider">
                        SLOT B: <span className="font-sans ml-1 text-sm">{slotB.name}</span>
                      </div>
                      {activeSlot === 'slotB' && powered && bluetoothConnected && <Check className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Tactile intensity slider dial */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] font-bold text-outline-variant uppercase tracking-wider block">Atmospheric Concentration</span>
                    <span className="font-mono text-sm text-secondary font-bold">{intensity}%</span>
                  </div>
                  
                  <div className="p-4 bg-white rounded-md border border-outline-variant/40 flex flex-col justify-center h-24">
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={intensity}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                      disabled={!powered || !bluetoothConnected}
                      className="w-full h-1.5 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-primary disabled:opacity-40"
                    />
                    <div className="flex justify-between mt-2 font-mono text-[9px] text-outline">
                      <span>Low (Drifting)</span>
                      <span>Medium (Flow)</span>
                      <span>High (Immersive)</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Schedules and Calendars Automation */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase">Timed Schedule Intervals</span>
                  </div>
                  <span className="font-mono text-[9px] text-[#555] uppercase bg-[#eaa] px-2 py-0.5 rounded-full font-bold">App Synced</span>
                </div>

                {/* Schedule list */}
                <div className="space-y-2">
                  {schedules.map((sched) => (
                    <div 
                      key={sched.id} 
                      className={`p-4 rounded-md border text-left flex justify-between items-center transition-all ${
                        sched.enabled && powered && bluetoothConnected
                          ? 'border-primary/40 bg-primary/4'
                          : 'border-outline-variant/30 bg-white opacity-60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Clock className="w-4 h-4 text-primary mt-1" />
                        <div>
                          <p className="font-serif text-sm font-bold text-primary">{sched.name}</p>
                          <p className="font-mono text-[10px] text-on-surface-variant mt-0.5">
                            {sched.startTime} to {sched.endTime} • Intensity <span className="font-semibold text-secondary">{sched.intensity}%</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {/* Enabled checkbox toggle state */}
                        <button
                          onClick={() => toggleScheduleActive(sched.id)}
                          disabled={!bluetoothConnected}
                          className={`w-8 h-5 rounded-full transition-colors flex items-center px-1 ${
                            sched.enabled ? 'bg-secondary justify-end' : 'bg-outline-variant/50 justify-start'
                          }`}
                        >
                          <span className="w-3.5 h-3.5 bg-white rounded-full shadow-sm" />
                        </button>

                        {/* Trash */}
                        <button 
                          onClick={() => deleteSchedule(sched.id)}
                          className="text-on-surface-variant hover:text-red-500 transition-colors p-1"
                          aria-label="Delete schedule"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Custom Time slot form creator */}
                <form onSubmit={handleAddNewSched} className="bg-white/50 p-4 rounded border border-outline-variant/40 space-y-4">
                  <span className="font-mono text-[10px] font-bold text-primary tracking-wider uppercase block">Program New Interval</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    
                    {/* Sched name */}
                    <div>
                      <label className="font-mono text-[9px] text-outline uppercase block mb-1">Interval Label</label>
                      <input
                        type="text"
                        required
                        value={newSchedName}
                        onChange={(e) => setNewSchedName(e.target.value)}
                        className="w-full bg-white border border-outline-variant rounded px-2.5 py-1.5 text-xs text-on-surface outline-none focus:border-primary"
                        placeholder="e.g. Afternoon Breeze"
                      />
                    </div>

                    {/* Start & End Times */}
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-mono text-[9px] text-outline uppercase block mb-1">Start Time</label>
                        <input
                          type="time"
                          required
                          value={newStartTime}
                          onChange={(e) => setNewStartTime(e.target.value)}
                          className="w-full bg-white border border-outline-variant rounded px-2 py-1 text-xs text-on-surface outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[9px] text-outline uppercase block mb-1">End Time</label>
                        <input
                          type="time"
                          required
                          value={newEndTime}
                          onChange={(e) => setNewEndTime(e.target.value)}
                          className="w-full bg-white border border-outline-variant rounded px-2 py-1 text-xs text-on-surface outline-none focus:border-primary"
                        />
                      </div>
                    </div>

                    {/* Sched intensity */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <label className="font-mono text-[9px] text-outline uppercase block">Intensity</label>
                        <span className="font-mono text-[10px] text-secondary font-bold">{newSchedIntensity}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={newSchedIntensity}
                        onChange={(e) => setNewSchedIntensity(Number(e.target.value))}
                        className="w-full h-1 bg-outline-variant rounded appearance-none cursor-pointer accent-primary mt-2"
                      />
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="py-2.5 px-4 bg-primary text-on-primary font-mono text-[10px] uppercase tracking-wider rounded hover:bg-primary-container transition-colors font-bold w-full md:w-auto"
                  >
                    Add Auto-Schedule Accord
                  </button>
                </form>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
