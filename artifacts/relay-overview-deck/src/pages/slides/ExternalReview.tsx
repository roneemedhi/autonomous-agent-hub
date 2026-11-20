export default function ExternalReview() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute bottom-0 right-0 top-[28vh] w-[40vw] bg-[#16202e]" />
      <div className="absolute bottom-0 right-0 top-[28vh] w-[40vw] fine-grid opacity-35" />
      <div className="absolute left-[6vw] top-[8vh] w-[86vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] max-w-[83vw] font-display text-[4.15vw] font-bold leading-[1.04] tracking-[-.065em]">External-action requests pause for supervisor review</h1>
      </div>
      <p className="absolute left-[6vw] top-[39vh] w-[50vw] text-[2.25vw] leading-[1.45] text-[#465266]">Run status, sample result, and estimated usage stay visible</p>
      <div className="absolute right-[11vw] top-[34vh] grid h-[29vw] w-[29vw] place-items-center rounded-[3vw] border border-white/15 bg-white/[.06]">
        <div className="flex h-[11vw] items-center gap-[2vw]">
          <span className="h-[11vw] w-[2.2vw] rounded-full bg-[#a99eff]" />
          <span className="h-[11vw] w-[2.2vw] rounded-full bg-[#a99eff]" />
        </div>
        <div className="absolute bottom-[3vw] left-[3vw] right-[3vw] flex items-center justify-between border-t border-white/15 pt-[1.6vw]">
          <span className="h-[.6vw] w-[5vw] rounded-full bg-white/65" />
          <span className="h-[.6vw] w-[5vw] rounded-full bg-[#75d4b4]" />
          <span className="h-[.6vw] w-[5vw] rounded-full bg-[#b8c1cf]" />
        </div>
      </div>
    </div>
  );
}
