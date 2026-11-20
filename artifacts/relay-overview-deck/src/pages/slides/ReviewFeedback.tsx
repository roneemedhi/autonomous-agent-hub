export default function ReviewFeedback() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute inset-y-0 right-0 w-[39vw] bg-[#16202e]" />
      <div className="absolute left-[6vw] top-[8vh] w-[68vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] max-w-[66vw] font-display text-[4.25vw] font-bold leading-[1.02] tracking-[-.065em]">Human review is a state transition</h1>
      </div>
      <div className="absolute left-[6vw] top-[37vh] w-[55vw] space-y-[4vh]">
        <p className="border-l-[.25vw] border-[#6656df] pl-[1.2vw] text-[2.2vw] leading-[1.45] text-[#465266]">Feedback revises the draft and returns it for review</p>
        <p className="border-l-[.25vw] border-[#168768] pl-[1.2vw] text-[2.2vw] leading-[1.45] text-[#465266]">No message, file, or external service is changed</p>
      </div>
      <div className="absolute right-[6vw] top-[32vh] w-[27vw]">
        <div className="rounded-[1.25vw] border border-white/20 bg-white/[.06] p-[1.5vw]">
          <div className="h-[.6vw] w-[12vw] rounded-full bg-white/75" />
          <div className="mt-[2vh] h-[.12vw] bg-white/20" />
          <div className="mt-[1.6vh] h-[.42vw] w-[19vw] rounded-full bg-white/55" />
          <div className="mt-[1vh] h-[.42vw] w-[14vw] rounded-full bg-white/25" />
          <div className="mt-[2vh] h-[.42vw] w-[16vw] rounded-full bg-[#a99eff]/80" />
        </div>
        <div className="mx-auto h-[6vh] w-[.15vw] bg-[#9ba4b1]" />
        <div className="rounded-[1vw] border border-[#dcebe3] bg-[#edf7f1] p-[1.4vw]">
          <div className="h-[.55vw] w-[16vw] rounded-full bg-[#168768]/50" />
          <div className="mt-[1.5vh] h-[.55vw] w-[12vw] rounded-full bg-[#168768]/30" />
        </div>
      </div>
    </div>
  );
}
