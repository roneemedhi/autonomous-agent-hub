export default function SampleOutputs() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute left-[6vw] top-[8vh] w-[77vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] font-display text-[4.3vw] font-bold leading-[1.02] tracking-[-.065em]">Sample outputs make the demo tangible</h1>
      </div>
      <div className="absolute left-[6vw] top-[29vh] w-[39vw] space-y-[2.4vh]">
        <p className="border-l-[.25vw] border-[#6656df] pl-[1.15vw] text-[2vw] leading-[1.4] text-[#465266]">A fictional competitive brief is generated locally</p>
        <p className="border-l-[.25vw] border-[#d9dce4] pl-[1.15vw] text-[2vw] leading-[1.4] text-[#465266]">Demo CSV: 120, 138, 151, 176 weekly signups</p>
        <p className="border-l-[.25vw] border-[#d9dce4] pl-[1.15vw] text-[2vw] leading-[1.4] text-[#465266]">Sample calculation: 146.25 average; +46.7% from week one to four</p>
        <p className="border-l-[.25vw] border-[#d9dce4] pl-[1.15vw] text-[2vw] leading-[1.4] text-[#465266]">No websites are visited and no Python is executed</p>
      </div>
      <div className="absolute right-[6vw] top-[30vh] h-[57vh] w-[43vw] rounded-[1.6vw] bg-[#16202e] p-[1.7vw]">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[1.5vw] font-semibold text-white">Demo CSV</div>
            <div className="mt-[.7vh] text-[1.5vw] text-[#aeb9c8]">120 · 138 · 151 · 176</div>
          </div>
          <div className="h-[.65vw] w-[.65vw] rounded-full bg-[#6656df]" />
        </div>
        <div className="relative mt-[4vh] h-[28vh] border-b border-l border-white/20">
          <div className="absolute inset-x-0 top-[10%] border-t border-white/10" />
          <div className="absolute inset-x-0 top-[38%] border-t border-white/10" />
          <div className="absolute inset-x-0 top-[66%] border-t border-white/10" />
          <svg viewBox="0 0 600 240" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-label="Chart of fictional weekly signup values">
            <path d="M 40 197 L 205 161 L 365 128 L 535 70" fill="none" stroke="#a99eff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="40" cy="197" r="10" fill="#6656df" stroke="#fff" strokeWidth="4" />
            <circle cx="205" cy="161" r="10" fill="#6656df" stroke="#fff" strokeWidth="4" />
            <circle cx="365" cy="128" r="10" fill="#6656df" stroke="#fff" strokeWidth="4" />
            <circle cx="535" cy="70" r="10" fill="#168768" stroke="#fff" strokeWidth="4" />
          </svg>
        </div>
        <div className="mt-[1.3vh] flex justify-between text-[1.5vw] font-medium text-white/70">
          <span>120</span><span>138</span><span>151</span><span>176</span>
        </div>
        <div className="mt-[3vh] grid grid-cols-[1fr_auto] items-center border-t border-white/15 pt-[2vh]">
          <div className="text-[1.5vw] font-medium text-[#b8c1cf]">146.25 average</div>
          <div className="text-[2.6vw] font-bold tracking-[-.05em] text-[#75d4b4]">+46.7%</div>
        </div>
      </div>
    </div>
  );
}
