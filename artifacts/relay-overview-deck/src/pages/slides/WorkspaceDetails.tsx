export default function WorkspaceDetails() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute left-[6vw] top-[8vh] w-[88vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] font-display text-[4.2vw] font-bold leading-[1.02] tracking-[-.065em]">One workspace for the full run</h1>
      </div>
      <div className="absolute left-[6vw] top-[31vh] w-[57vw]">
        <div className="border-t border-[#dfe3e9] py-[2.4vh]">
          <p className="text-[2vw] leading-[1.42] text-[#465266]"><strong className="font-bold text-[#18212f]">Approvals:</strong> review, approve, or provide feedback</p>
        </div>
        <div className="border-t border-[#dfe3e9] py-[2.4vh]">
          <p className="text-[2vw] leading-[1.42] text-[#465266]"><strong className="font-bold text-[#18212f]">Usage:</strong> runtime meter, demo credits, ledger, and CSV export</p>
        </div>
        <div className="border-t border-b border-[#dfe3e9] py-[2.4vh]">
          <p className="text-[2vw] leading-[1.42] text-[#465266]"><strong className="font-bold text-[#18212f]">Settings:</strong> disconnected services and resettable demo data</p>
        </div>
      </div>
      <div className="absolute right-[6vw] top-[30vh] h-[56vh] w-[29vw] rounded-[1.5vw] bg-[#16202e] p-[1.7vw]">
        <div className="flex h-full flex-col justify-between">
          <div className="h-[.45vw] w-[9vw] rounded-full bg-white/65" />
          <div className="flex items-center gap-[1vw] border-y border-white/15 py-[2.2vh]">
            <span className="h-[2vw] w-[2vw] rounded-[.6vw] bg-[#6656df]" />
            <span className="h-[.45vw] flex-1 rounded-full bg-white/50" />
          </div>
          <div className="flex items-center gap-[1vw] border-b border-white/15 pb-[2.2vh]">
            <span className="h-[2vw] w-[2vw] rounded-[.6vw] bg-[#168768]" />
            <span className="h-[.45vw] flex-1 rounded-full bg-white/35" />
          </div>
          <div className="flex h-[11vh] items-end gap-[.8vw] rounded-[.8vw] border border-white/10 px-[1vw] pb-[1vw]">
            <span className="h-[4vh] flex-1 rounded-t-[.25vw] bg-[#6656df]/60" />
            <span className="h-[7vh] flex-1 rounded-t-[.25vw] bg-[#a99eff]" />
            <span className="h-[5vh] flex-1 rounded-t-[.25vw] bg-[#75d4b4]" />
            <span className="h-[8vh] flex-1 rounded-t-[.25vw] bg-[#6656df]" />
          </div>
        </div>
      </div>
    </div>
  );
}
