export default function NextMilestone() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute inset-y-0 right-0 w-[41vw] bg-[#16202e]" />
      <div className="absolute left-[6vw] top-[9vh] w-[60vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] max-w-[59vw] font-display text-[4.35vw] font-bold leading-[1.02] tracking-[-.065em]">The production runtime is the next milestone</h1>
      </div>
      <div className="absolute left-[6vw] top-[31vh] w-[55vw]">
          <div className="mb-[2vh] text-[1.5vw] font-bold uppercase tracking-[.12em] text-[#6656df]">Planned</div>
        <div className="space-y-[2.3vh]">
          <div className="flex gap-[1vw]"><span className="mt-[.65vh] h-[.65vw] w-[.65vw] shrink-0 rounded-full bg-[#6656df]" /><p className="text-[2vw] leading-[1.38] text-[#465266]">Planned: Python FastAPI service and cyclic LangGraph workflow</p></div>
          <div className="flex gap-[1vw]"><span className="mt-[.65vh] h-[.65vw] w-[.65vw] shrink-0 rounded-full bg-[#6656df]" /><p className="text-[2vw] leading-[1.38] text-[#465266]">Planned: Claude API plus bounded web, isolated Python, and workspace logs</p></div>
          <div className="flex gap-[1vw]"><span className="mt-[.65vh] h-[.65vw] w-[.65vw] shrink-0 rounded-full bg-[#6656df]" /><p className="text-[2vw] leading-[1.38] text-[#465266]">Planned: persisted approval/resume and auditable Stripe metering</p></div>
        </div>
        <div className="mt-[4vh] border-t border-[#dfe3e9] pt-[2.5vh]">
          <div className="text-[1.5vw] font-bold uppercase tracking-[.12em] text-[#168768]">Current state</div>
          <p className="mt-[1.5vh] max-w-[49vw] text-[2vw] leading-[1.4] text-[#465266]">Current state: interactive browser simulation; these services are not connected</p>
        </div>
      </div>
      <div className="absolute right-[5vw] top-[29vh] w-[34vw]">
        <div className="rounded-[1.35vw] border border-white/15 bg-white/[.05] p-[1.5vw]">
          <div className="flex items-center gap-[.85vw] rounded-[.8vw] bg-[#6656df] px-[1vw] py-[1.7vh]">
            <span className="h-[.8vw] w-[.8vw] rounded-full bg-white" />
            <span className="text-[1.5vw] font-semibold text-white">Python FastAPI service</span>
          </div>
          <div className="mx-auto h-[3vh] w-[.12vw] bg-white/30" />
          <div className="flex items-center gap-[.85vw] rounded-[.8vw] border border-[#a99eff]/35 bg-[#6656df]/20 px-[1vw] py-[1.7vh]">
            <span className="h-[.8vw] w-[.8vw] rounded-full bg-[#a99eff]" />
            <span className="text-[1.5vw] font-semibold text-[#e0dcff]">cyclic LangGraph workflow</span>
          </div>
          <div className="my-[2.6vh] grid grid-cols-2 gap-[.7vw]">
          <div className="rounded-[.7vw] border border-white/15 px-[.9vw] py-[1.3vh] text-[1.5vw] leading-[1.35] text-white/75">Claude API</div>
            <div className="rounded-[.7vw] border border-white/15 px-[.9vw] py-[1.3vh] text-[1.5vw] leading-[1.35] text-white/75">bounded web</div>
            <div className="rounded-[.7vw] border border-white/15 px-[.9vw] py-[1.3vh] text-[1.5vw] leading-[1.35] text-white/75">isolated Python</div>
            <div className="rounded-[.7vw] border border-white/15 px-[.9vw] py-[1.3vh] text-[1.5vw] leading-[1.35] text-white/75">workspace logs</div>
          </div>
          <div className="h-[.12vw] bg-white/20" />
          <div className="mt-[2vh] rounded-[.8vw] bg-[#168768]/15 px-[1vw] py-[1.5vh] text-[1.5vw] font-semibold leading-[1.35] text-[#75d4b4]">persisted approval/resume · auditable Stripe metering</div>
        </div>
        <div className="mt-[2vh] text-center text-[1.5vw] font-semibold text-[#c8c1ff]">interactive browser simulation</div>
      </div>
    </div>
  );
}
