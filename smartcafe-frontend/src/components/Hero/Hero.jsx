import Badge from "../ui/Badge";
// Amber hero banner with headline and two rotated studio drink photos clipped by the edge.
function Hero({ leftDrinkImage, rightDrinkImage }) {
  return (
    <div className="container mt-2 mb-8">
      <div className="relative rounded-[32px] bg-brand px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-11 overflow-hidden">
        <div className="max-w-xl relative z-10">
          <Badge variant="dark" className="text-[10px] tracking-[0.14em] uppercase px-3.5 py-1.5 mb-5">
            SCAN · PICK · SIP TOGETHER
          </Badge>
          <h1 className="font-display text-3xl sm:text-5xl md:text-[54px] font-extrabold leading-[0.98] tracking-tight text-ink uppercase mb-4">
            THE MENU,
            <br />
            STRAIGHT FROM
            <br />
            THE BAR<span className="text-coral">.</span>
          </h1>
          <p className="text-sm text-ink/80 max-w-md leading-relaxed">
            Every drink is built to order at your table. Scan the QR, pick yours, and watch the shared cart fill up.
          </p>
        </div>
        {rightDrinkImage && (
          <img src={rightDrinkImage} alt="Featured iced berry drink" className="hidden md:block absolute -top-6 right-12 w-36 aspect-[4/5] object-cover rotate-6 rounded-2xl shadow-xl pointer-events-none" />
        )}
        {leftDrinkImage && (
          <img src={leftDrinkImage} alt="Featured iced coffee" className="hidden md:block absolute -bottom-8 right-48 w-36 aspect-[4/5] object-cover -rotate-6 rounded-2xl shadow-xl pointer-events-none" />
        )}
      </div>
    </div>
  );
}
export default Hero;
