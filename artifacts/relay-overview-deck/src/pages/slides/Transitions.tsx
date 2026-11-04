export default function Transitions() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute inset-0 deck-grid opacity-50" />
      <div className="absolute left-[6vw] top-[8vh] w-[88vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] max-w-[73vw] font-display text-[4.15vw] font-bold leading-[1.02] tracking-[-.065em]">See each transition, not just a final answer</h1>
      </div>
      <div className="absolute left-[6vw] top-[31vh] w-[39vw] space-y-[3.3vh]">
        <p className="border-l-[.25vw] border-[#6656df] pl-[1.2vw] text-[2vw] leading-[1.45] text-[#465266]">Planning → tool execution → evaluation → correction → reporting</p>
        <p className="border-l-[.25vw] border-[#d9dce4] pl-[1.2vw] text-[2vw] leading-[1.45] text-[#465266]">The browser simulation advances through each state</p>
        <p className="border-l-[.25vw] border-[#d9dce4] pl-[1.2vw] text-[2vw] leading-[1.45] text-[#465266]">No live tools run in this demo</p>
      </div>
      <div className="absolute right-[6vw] top-[30vh] h-[56vh] w-[43vw] rounded-[1.7vw] bg-[#16202e] p-[2vw]">
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center gap-[1.2vw]">
            <div className="grid h-[3.6vw] w-[3.6vw] place-items-center rounded-[1vw] bg-[#6656df] text-[1.5vw] font-bold text-white">01</div>
            <div className="h-[.18vw] flex-1 bg-[#168768]" />
            <div className="grid h-[3.6vw] w-[3.6vw] place-items-center rounded-[1vw] bg-[#168768] text-[1.5vw] font-bold text-white">02</div>
            <div className="h-[.18vw] flex-1 bg-[#168768]" />
            <div className="grid h-[3.6vw] w-[3.6vw] place-items-center rounded-[1vw] bg-[#168768] text-[1.5vw] font-bold text-white">03</div>
            <div className="h-[.18vw] flex-1 bg-[#6656df]" />
            <div className="grid h-[3.6vw] w-[3.6vw] place-items-center rounded-[1vw] border-[.14vw] border-[#b0a7ff] bg-[#6656df]/20 text-[1.5vw] font-bold text-[#c8c1ff]">04</div>
            <div className="h-[.18vw] flex-1 bg-white/20" />
            <div className="grid h-[3.6vw] w-[3.6vw] place-items-center rounded-[1vw] border border-white/25 text-[1.5vw] font-bold text-white/50">05</div>
          </div>
          <div className="grid grid-cols-5 gap-[.65vw] text-center font-medium leading-[1.25] text-white">
            <div className="text-[1.5vw]">Planning</div>
            <div className="text-[1.5vw]">tool execution</div>
            <div className="text-[1.5vw]">evaluation</div>
            <div className="text-[1.5vw] text-[#c8c1ff]">correction</div>
            <div className="text-[1.5vw] text-white/55">reporting</div>
          </div>
          <div className="rounded-[.9vw] border border-white/15 bg-white/[.06] p-[1.3vw]">
            <div className="flex items-center gap-[.8vw]">
              <span className="h-[.75vw] w-[.75vw] rounded-full bg-[#6656df]" />
              <div className="h-[.35vw] w-[8vw] rounded-full bg-white/70" />
              <div className="ml-auto h-[.55vw] w-[.55vw] rounded-full bg-[#168768]" />
            </div>
            <div className="mt-[1.5vh] flex gap-[.55vw]">
              <div className="h-[.35vw] w-[10vw] rounded-full bg-white/25" />
              <div className="h-[.35vw] w-[7vw] rounded-full bg-white/15" />
              <div className="h-[.35vw] w-[5vw] rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
