export default function Workspace() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute left-[6vw] top-[8vh]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] font-display text-[4.2vw] font-bold leading-[1.02] tracking-[-.065em]">One workspace for the full run</h1>
      </div>
      <div className="absolute left-[6vw] top-[29vh] w-[43vw]">
        <div className="border-t border-[#dfe3e9] py-[2.2vh]">
          <p className="text-[2vw] leading-[1.38] text-[#465266]"><strong className="font-bold text-[#18212f]">Overview:</strong> run activity and workflow state</p>
        </div>
        <div className="border-t border-[#dfe3e9] py-[2.2vh]">
          <p className="text-[2vw] leading-[1.38] text-[#465266]"><strong className="font-bold text-[#18212f]">Runs:</strong> task prompt, timeline, and generated result</p>
        </div>
        <div className="border-t border-[#dfe3e9] py-[2.2vh]">
          <p className="text-[2vw] leading-[1.38] text-[#465266]"><strong className="font-bold text-[#18212f]">Approvals:</strong> review, approve, or provide feedback</p>
        </div>
        <div className="border-t border-[#dfe3e9] py-[2.2vh]">
          <p className="text-[2vw] leading-[1.38] text-[#465266]"><strong className="font-bold text-[#18212f]">Usage:</strong> runtime meter, demo credits, ledger, and CSV export</p>
        </div>
        <div className="border-t border-b border-[#dfe3e9] py-[2.2vh]">
          <p className="text-[2vw] leading-[1.38] text-[#465266]"><strong className="font-bold text-[#18212f]">Settings:</strong> disconnected services and resettable demo data</p>
        </div>
      </div>
      <div className="absolute right-[6vw] top-[27vh] h-[62vh] w-[41vw] overflow-hidden rounded-[1.5vw] bg-[#16202e] p-[1.15vw] shadow-xl">
        <div className="flex h-full overflow-hidden rounded-[.8vw] bg-[#f5f6f8]">
          <div className="w-[23%] bg-[#182331] px-[.85vw] py-[2vh]">
            <div className="mb-[3vh] flex items-center gap-[.5vw]"><span className="grid h-[1.7vw] w-[1.7vw] place-items-center rounded-[.5vw] bg-[#6656df]" /><span className="h-[.45vw] w-[3vw] rounded-full bg-white/70" /></div>
            <div className="space-y-[1.25vh]">
              <div className="h-[2vh] rounded-[.4vw] bg-[#6656df]/45 px-[.7vw] py-[.8vh]" />
              <div className="h-[.35vw] w-[2.8vw] rounded-full bg-[#b1bdcc]/70" />
              <div className="h-[.35vw] w-[3.8vw] rounded-full bg-[#b1bdcc]/70" />
              <div className="h-[.35vw] w-[2.5vw] rounded-full bg-[#b1bdcc]/70" />
              <div className="h-[.35vw] w-[3.3vw] rounded-full bg-[#b1bdcc]/70" />
            </div>
          </div>
          <div className="min-w-0 flex-1 px-[1.5vw] py-[2vh]">
            <div className="mb-[2vh] h-[.42vw] w-[7vw] rounded-full bg-[#18212f]/80" />
            <div className="grid grid-cols-3 gap-[.5vw]">
              <div className="rounded-[.45vw] border border-[#e6e9ef] bg-white p-[.8vw]"><div className="h-[.28vw] w-[3vw] rounded-full bg-[#aeb6c4]" /><div className="mt-[1vh] h-[.95vw] w-[1.8vw] rounded-sm bg-[#6656df]" /></div>
              <div className="rounded-[.45vw] border border-[#e6e9ef] bg-white p-[.8vw]"><div className="h-[.28vw] w-[2vw] rounded-full bg-[#aeb6c4]" /><div className="mt-[1vh] h-[.95vw] w-[1.2vw] rounded-sm bg-[#6656df]" /></div>
              <div className="rounded-[.45vw] border border-[#e6e9ef] bg-white p-[.8vw]"><div className="h-[.28vw] w-[2.4vw] rounded-full bg-[#aeb6c4]" /><div className="mt-[1vh] h-[.95vw] w-[2.1vw] rounded-sm bg-[#168768]" /></div>
            </div>
            <div className="mt-[1.6vh] rounded-[.5vw] border border-[#e6e9ef] bg-white p-[.9vw]">
              <div className="h-[.3vw] w-[5vw] rounded-full bg-[#18212f]/70" />
              <div className="mt-[1.3vh] flex items-center">
                <div className="h-[1.1vw] w-[1.1vw] rounded-full bg-[#168768]" /><div className="h-[.1vw] flex-1 bg-[#cdd4df]" /><div className="h-[1.1vw] w-[1.1vw] rounded-full bg-[#6656df]" /><div className="h-[.1vw] flex-1 bg-[#cdd4df]" /><div className="h-[1.1vw] w-[1.1vw] rounded-full border border-[#d9dde5] bg-white" />
              </div>
            </div>
            <div className="mt-[1.6vh] grid grid-cols-[1.15fr_.9fr] gap-[.55vw]">
              <div className="rounded-[.5vw] border border-[#e6e9ef] bg-white p-[.9vw]">
                <div className="mb-[1.5vh] h-[.3vw] w-[4vw] rounded-full bg-[#18212f]/70" />
                <div className="space-y-[1.1vh]"><div className="h-[3.3vh] rounded-[.3vw] bg-[#fbfcfd]" /><div className="h-[3.3vh] rounded-[.3vw] bg-[#fbfcfd]" /><div className="h-[3.3vh] rounded-[.3vw] bg-[#fbfcfd]" /></div>
              </div>
              <div className="rounded-[.5vw] border border-[#dedaf7] bg-white p-[.9vw]">
                <div className="flex items-center gap-[.4vw]"><span className="h-[.5vw] w-[.5vw] rounded-full bg-[#6656df]" /><span className="h-[.28vw] w-[3vw] rounded-full bg-[#a99eff]" /></div>
                <div className="mt-[1.5vh] h-[.38vw] w-[4.5vw] rounded-full bg-[#18212f]/75" />
                <div className="mt-[1vh] h-[5vh] rounded-[.3vw] bg-[#fbfaf7]" />
                <div className="mt-[1vh] grid grid-cols-2 gap-[.35vw]"><div className="h-[2vh] rounded-[.25vw] bg-[#6656df]" /><div className="h-[2vh] rounded-[.25vw] border border-[#ddd8f2]" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
