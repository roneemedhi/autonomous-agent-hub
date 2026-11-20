export default function Delegate() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute inset-0 deck-grid opacity-60" />
      <div className="absolute left-[6vw] top-[8vh] w-[65vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] max-w-[60vw] font-display text-[4.4vw] font-bold leading-[1.02] tracking-[-.065em]">Delegate steps. Keep the decision.</h1>
      </div>
      <p className="absolute left-[6vw] top-[30vh] w-[34vw] text-[2.35vw] font-medium leading-[1.45] text-[#465266]">Demo lifecycle: plan → execute tools → evaluate → correct → report</p>
      <div className="absolute right-[6vw] top-[29vh] h-[58vh] w-[42vw] rounded-[1.8vw] bg-[#16202e] p-[2vw] text-white">
        <div className="absolute left-[3.7vw] top-[8vh] h-[35vh] w-[.13vw] bg-[#536071]" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center gap-[1.3vw]">
            <span className="grid h-[3.2vw] w-[3.2vw] place-items-center rounded-[1vw] bg-[#6656df] text-[1.5vw] font-bold">01</span>
            <span className="text-[1.65vw] font-semibold">plan</span>
          </div>
          <div className="flex items-center gap-[1.3vw]">
            <span className="grid h-[3.2vw] w-[3.2vw] place-items-center rounded-[1vw] bg-[#6656df] text-[1.5vw] font-bold">02</span>
            <span className="text-[1.65vw] font-semibold">execute tools</span>
          </div>
          <div className="flex items-center gap-[1.3vw]">
            <span className="grid h-[3.2vw] w-[3.2vw] place-items-center rounded-[1vw] bg-[#6656df] text-[1.5vw] font-bold">03</span>
            <span className="text-[1.65vw] font-semibold">evaluate</span>
          </div>
          <div className="flex items-center gap-[1.3vw]">
            <span className="grid h-[3.2vw] w-[3.2vw] place-items-center rounded-[1vw] border-[.16vw] border-[#a99eff] bg-[#252441] text-[1.5vw] font-bold text-[#c8c1ff]">04</span>
            <span className="text-[1.65vw] font-semibold">correct</span>
            <span className="ml-auto h-[.55vw] w-[.55vw] rounded-full bg-[#b0a7ff]" />
          </div>
          <div className="flex items-center gap-[1.3vw]">
            <span className="grid h-[3.2vw] w-[3.2vw] place-items-center rounded-[1vw] border border-white/25 text-[1.5vw] font-bold text-white/55">05</span>
            <span className="text-[1.65vw] font-semibold text-white/65">report</span>
          </div>
        </div>
      </div>
    </div>
  );
}
