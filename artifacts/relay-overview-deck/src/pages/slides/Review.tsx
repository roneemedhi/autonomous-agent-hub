export default function Review() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute inset-y-0 right-0 w-[39vw] bg-[#16202e]" />
      <div className="absolute left-[6vw] top-[8vh] w-[68vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] max-w-[66vw] font-display text-[4.25vw] font-bold leading-[1.02] tracking-[-.065em]">Human review is a state transition</h1>
      </div>
      <div className="absolute left-[6vw] top-[29vh] w-[53vw] space-y-[2.4vh]">
        <div className="flex gap-[1vw]">
          <span className="mt-[.7vh] h-[.65vw] w-[.65vw] shrink-0 rounded-full bg-[#6656df]" />
          <p className="text-[2vw] leading-[1.42] text-[#465266]">External-action prompts pause before the proposed action</p>
        </div>
        <div className="flex gap-[1vw]">
          <span className="mt-[.7vh] h-[.65vw] w-[.65vw] shrink-0 rounded-full bg-[#168768]" />
          <p className="text-[2vw] leading-[1.42] text-[#465266]">Approval resumes the local simulation only</p>
        </div>
        <div className="flex gap-[1vw]">
          <span className="mt-[.7vh] h-[.65vw] w-[.65vw] shrink-0 rounded-full bg-[#6656df]" />
          <p className="text-[2vw] leading-[1.42] text-[#465266]">Feedback revises the draft and returns it for review</p>
        </div>
        <div className="flex gap-[1vw]">
          <span className="mt-[.7vh] h-[.65vw] w-[.65vw] shrink-0 rounded-full bg-[#18212f]" />
          <p className="text-[2vw] leading-[1.42] text-[#465266]">No message, file, or external service is changed</p>
        </div>
      </div>
      <div className="absolute right-[5.8vw] top-[30vh] w-[32vw]">
        <div className="rounded-[1.25vw] border border-white/20 bg-white/[.06] p-[1.5vw] text-white">
          <div className="flex items-center gap-[.8vw]">
            <span className="h-[.9vw] w-[.9vw] rounded-full bg-[#6656df]" />
            <span className="h-[.6vw] w-[14vw] rounded-full bg-white/75" />
          </div>
          <div className="mt-[2vh] h-[.12vw] bg-white/20" />
          <div className="mt-[1.6vh] h-[.42vw] w-[18vw] rounded-full bg-white/55" />
          <div className="mt-[1vh] h-[.42vw] w-[12vw] rounded-full bg-white/25" />
          <div className="mt-[2vh] flex gap-[.7vw]">
            <div className="grid h-[3.6vw] flex-1 place-items-center rounded-[.6vw] bg-[#168768]"><span className="h-[.55vw] w-[4vw] rounded-full bg-white/80" /></div>
            <div className="grid h-[3.6vw] flex-1 place-items-center rounded-[.6vw] border border-[#a99eff]/55 bg-[#6656df]/25"><span className="h-[.55vw] w-[4vw] rounded-full bg-[#ddd9ff]" /></div>
          </div>
        </div>
        <div className="mx-auto h-[6vh] w-[.15vw] bg-[#9ba4b1]" />
        <div className="flex h-[6vh] items-center rounded-[1vw] border border-[#dcebe3] bg-[#edf7f1] px-[1.4vw]"><span className="h-[.7vw] w-[.7vw] rounded-full bg-[#168768]" /><span className="ml-[.8vw] h-[.45vw] w-[12vw] rounded-full bg-[#168768]/45" /></div>
      </div>
    </div>
  );
}
