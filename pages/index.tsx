import Image from "next/image";

function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}: any) {
  const base =
    "inline-flex items-center justify-center font-medium transition-all duration-200";
  const variants: Record<string, string> = {
    primary:
      "bg-black text-white hover:bg-gray-900 shadow-lg px-6 py-3 rounded-lg",
    secondary:
      "bg-white border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-6 py-3 rounded-lg",
    subtle: "bg-gray-100 text-black hover:bg-gray-200 px-6 py-3 rounded-lg",
  };
  return (
    <button
      {...props}
      className={`${base} ${variants[variant] || ""} ${className}`}
    >
      {children}
    </button>
  );
}

export default function Page() {
  return (
    <div className="relative bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* ================= NAVBAR ================= */}
        <header className="flex items-center justify-between py-6">
          {/* Left Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/assets/nav-coffe.png"
              alt="Coffee Test logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="text-2xl font-semibold">Coffee Test</span>
          </div>

          {/* Right Menu (hidden on small screens) */}
          <nav className="hidden md:flex items-center gap-6">
            <a className="font-semibold text-lg text-black hover:text-gray-700">
              Contact
            </a>
            <a className="font-semibold text-lg text-black hover:text-gray-700">
              Twitter
            </a>

            <Button variant="subtle" className="flex items-center gap-2">
              <Image
                src="/assets/nav-apple.png"
                alt="Apple logo"
                width={19}
                height={24}
              />
              <span className="text-base">Download for Mac</span>
            </Button>
          </nav>
        </header>

        {/* ================= HERO SECTION ================= */}
<section className="mt-12 md:mt-20 lg:mt-24">
  <div className="flex flex-col items-start gap-4">
    {/* Left: Heading + buttons */}
    <div className="w-full max-w-3xl">
     <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.15] text-black text-left">
  A tiny time <br />
  tracker for your <br />
  next big project
</h1>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-6">
        {/* Download for Mac */}
        <Button
          variant="primary"
          className="w-full sm:w-auto flex items-center gap-3 justify-start shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
          aria-label="Download for Mac"
        >
          <Image
            src="/assets/apple-logo-button.png"
            alt="Apple logo"
            width={20}
            height={26}
          />
          <span className="text-base font-semibold">Download for Mac</span>
        </Button>

        {/* Product Hunt */}
        <Button
          variant="secondary"
          className="w-full sm:w-auto flex items-center gap-2 justify-between"
        >
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 rounded-full p-2 flex items-center justify-center">
              <Image
                src="/assets/product-hunt-front.png"
                alt="Product Hunt"
                width={18}
                height={18}
              />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-bold text-[10px] tracking-wide">
                FEATURED ON
              </span>
              <span className="font-bold text-base md:text-lg">
                Product Hunt
              </span>
            </div>
          </div>
          <div className="p-1">
            <Image
              src="/assets/product-hunt-back.png"
              alt="Product Hunt badge"
              width={22}
              height={22}
            />
          </div>
        </Button>
      </div>
    </div>

    {/*  Hero image BELOW text */}
    <div className="mt-10 w-full">
      <div className="rounded-3xl overflow-hidden shadow-md max-w-full">
        <Image
          src="/assets/main-img.png"
          alt="App preview"
          width={1434}
          height={770}
          className="w-full h-auto object-cover"
        />
      </div>
    </div>
  </div>
</section>



        {/* ================= FEATURES ================= */}
        <section className="mt-20 md:mt-28 flex flex-col gap-12">
          {[
            [
              {
                icon: "/assets/1st-feture-icon.png",
                title: "Hassle-free time tracking",
              },
              {
                icon: "/assets/2nd-feture-icon.png",
                title: "Perfect for freelancers",
              },
              {
                icon: "/assets/3rd-feture-icon.png",
                title: "Useful insights and analytics",
              },
              { icon: "/assets/4th-feture-icon.png", title: "Quick export to CSV" },
            ],
            [
              {
                icon: "/assets/5th-feture-icon.png",
                title: "Daily limits and notifications",
              },
              { icon: "/assets/6th-feture-icon.png", title: "Menubar extension" },
              { icon: "/assets/7th-feture-icon.png", title: "Playful customization" },
              { icon: "/assets/8th-feture-icon.png", title: "Unlimited projects" },
            ],
          ].map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 justify-items-center"
            >
              {row.map((item, j) => (
                <div
                  key={j}
                  className="flex flex-col items-center text-center max-w-[220px]"
                >
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={80}
                    height={80}
                    className="mb-4"
                  />
                  <p className="text-2xl font-semibold">{item.title}</p>
                </div>
              ))}
            </div>
          ))}
        </section>

        {/* ================= DOWNLOAD BUTTON ================= */}
        <div className="flex justify-center mt-12">
          <Button variant="primary" className="flex items-center gap-2">
            <Image
              src="/assets/apple-logo-button.png"
              alt="Apple logo"
              width={18}
              height={23}
            />
            <span className="font-semibold text-base">Download for Mac</span>
          </Button>
        </div>

        {/* ================= FOOTER ================= */}
        <footer className="flex flex-col items-center text-center py-16 gap-3">
          <Image
            src="/assets/footer-heart.png"
            alt="Heart icon"
            width={24}
            height={22}
            className="opacity-50"
          />
          <p className="font-bold text-lg text-black opacity-50">
            Made by freelancers for freelancers
          </p>
          <p className="font-semibold text-sm text-black opacity-30">
            This is an Anyday Inc Test Project inspired by trycoffee.co
          </p>
        </footer>
      </div>
    </div>
  );
}
