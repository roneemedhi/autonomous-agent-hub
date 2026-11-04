export default function Usage() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f5f6f8] text-[#18212f]">
      <div className="absolute left-[6vw] top-[8vh] w-[74vw]">
        <div className="h-[.45vw] w-[4vw] rounded-full bg-[#6656df]" />
        <h1 className="mt-[2.2vh] font-display text-[4.4vw] font-bold leading-[1.02] tracking-[-.065em]">Usage math is visible and exportable</h1>
      </div>
      <div className="absolute left-[6vw] top-[30vh] w-[37vw] space-y-[2.6vh]">
        <p className="border-l-[.25vw] border-[#6656df] pl-[1.1vw] text-[2vw] leading-[1.4] text-[#465266]">Illustrative rate: $0.0008 per runtime second</p>
        <p className="border-l-[.25vw] border-[#d9dce4] pl-[1.1vw] text-[2vw] leading-[1.4] text-[#465266]">Demo credit: $0.01; 44 seconds = $0.0352 = 3.52 credits</p>
        <p className="border-l-[.25vw] border-[#d9dce4] pl-[1.1vw] text-[2vw] leading-[1.4] text-[#465266]">Ledger shows runtime, rate, estimated USD, credits, and local reference</p>
        <p className="border-l-[.25vw] border-[#168768] pl-[1.1vw] text-[2vw] leading-[1.4] text-[#465266]">CSV export; no Stripe request or payment</p>
      </div>
      <div className="absolute right-[6vw] top-[30vh] h-[56vh] w-[45vw] rounded-[1.4vw] border border-[#e0e4eb] bg-white p-[1.8vw]">
        <div className="flex items-center justify-between">
          <div className="text-[1.5vw] font-bold">44</div>
          <div className="text-[1.5vw] text-[#758093]">runtime</div>
          <div className="text-[2vw] text-[#9aa3b2]">×</div>
          <div className="text-[1.5vw] font-bold">$0.0008</div>
          <div className="text-[1.5vw] text-[#758093]">per runtime second</div>
        </div>
        <div className="my-[2.5vh] h-[.12vw] bg-[#e6e9ef]" />
        <div className="flex items-center justify-between">
          <div className="text-[3.2vw] font-extrabold tracking-[-.07em] text-[#6656df]">$0.0352</div>
          <div className="text-[1.5vw] text-[#758093]">estimated USD</div>
          <div className="text-[2vw] text-[#9aa3b2]">÷</div>
          <div className="text-[1.7vw] font-bold">$0.01</div>
          <div className="text-[1.5vw] text-[#758093]">demo credit</div>
        </div>
        <div className="mt-[1.5vh] flex items-center justify-end gap-[1vw] border-b border-[#e6e9ef] pb-[2vh]">
          <span className="text-[1.5vw] text-[#758093]">demo credits</span>
          <span className="text-[2vw] font-bold text-[#168768]">= 3.52</span>
        </div>
        <div className="mt-[2.5vh] flex items-center justify-between">
          <div className="text-[1.5vw] font-bold">Ledger</div>
          <div className="rounded-[.5vw] bg-[#6656df] px-[1vw] py-[.8vh] text-[1.5vw] font-semibold text-white">CSV export</div>
        </div>
        <div className="mt-[1.5vh] grid grid-cols-[1fr_.7fr_.9fr_.7fr] gap-[.45vw] border-b border-[#e7eaf0] pb-[1vh] text-[1.5vw] font-semibold text-[#758093]">
          <span>runtime</span><span>rate</span><span>estimated USD</span><span>credits</span>
        </div>
        <div className="mt-[1.4vh] grid grid-cols-[1fr_.7fr_.9fr_.7fr] gap-[.45vw] text-[1.5vw] font-medium text-[#465266]">
          <span>44 sec</span><span>$0.0008</span><span>$0.0352</span><span>3.52</span>
        </div>
        <div className="mt-[1.4vh] text-[1.5vw] text-[#8a94a4]">local reference</div>
      </div>
    </div>
  );
}
