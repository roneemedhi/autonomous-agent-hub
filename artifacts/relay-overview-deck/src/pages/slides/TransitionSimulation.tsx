export default function TransitionSimulation() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute inset-0 deck-grid opacity-50" />
      <div className="absolute left-[6vw] top-[8vh] w-[88vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] max-w-[78vw] font-display text-[4.15vw] font-bold leading-[1.02] tracking-[-.065em]">See each transition, not just a final answer</h1>
      </div>
      <div className="absolute left-[6vw] top-[34vh] w-[88vw] space-y-[4vh]">
        <p className="border-l-[.25vw] border-[#6656df] pl-[1.2vw] text-[2.25vw] leading-[1.45] text-[#465266]">The browser simulation advances through each state</p>
        <p className="border-l-[.25vw] border-[#168768] pl-[1.2vw] text-[2.25vw] leading-[1.45] text-[#465266]">No live tools run in this demo</p>
      </div>
      <div className="absolute bottom-[8vh] left-[6vw] right-[6vw] flex h-[13vh] items-center gap-[1.5vw] rounded-[1.2vw] bg-[#16202e] px-[2vw]">
        <span className="h-[.75vw] flex-1 rounded-full bg-[#6656df]" />
        <span className="h-[.75vw] flex-1 rounded-full bg-[#6656df]" />
        <span className="h-[.75vw] flex-1 rounded-full bg-[#a99eff]" />
        <span className="h-[.75vw] flex-1 rounded-full bg-white/20" />
        <span className="h-[.75vw] flex-1 rounded-full bg-white/20" />
        <span className="grid h-[4vw] w-[4vw] place-items-center rounded-full bg-[#168768]">
          <span className="h-[1.1vw] w-[1.1vw] rounded-full bg-white" />
        </span>
      </div>
    </div>
  );
}
