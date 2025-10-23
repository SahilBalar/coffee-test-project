// reusable button componenet
import Image from "next/image";
function Button({ children, className = "", style = {}, ...props }: any) {
  return (
    <button
      {...props}
      style={{ borderRadius: 16, ...style }}
      className={`inline-flex items-center justify-center font-medium ${className}`}
    >
      {children}
    </button>
  );
}

// main page component
export default function page() {
  return (
    <div className="relative bg-white min-h-[2400px] overflow-hidden max-md:min-h-0 max-md:flex max-md:flex-col max-md:items-center">
      <div className="relative mx-auto w-[1440px] max-w-full">

        {/* NAVEBAR */}
        <header className="absolute top-0 left-0 w-[1440px] h-[100px] flex items-center justify-between px-[40px] py-[18px] z-50 max-md:relative max-md:flex-col max-md:w-full max-md:gap-3 max-md:py-[20px]">
          {/* left section */}
          <div className="flex items-center gap-[23.49px] ml-[40px] max-md:justify-center">
            <Image
              src="/assets/nav-coffe.png"
              alt="Coffe Test logo"
              width={36}
              height={36}
              className="object-contain"
            />
            <span className="text-[24px] text-[#000000] font-semibold leading-[36px] tracking-tight">
              Coffee Test
            </span>
          </div>

          {/* right section */}
          <div className="flex items-center gap-[22.31px] mr-[40px] h-[64px] max-md:hidden">
            <a className="font-[700] text-[18px] leading-[21.6px] text-[#000000]">Contact</a>
            <a className="font-[700] text-[18px] leading-[21.6px] text-[#000000]">Twitter</a>
            <Button className="w-[225px] h-[63px] bg-[#00000008] text-black flex items-center justify-center gap-[6.55px]">
              <Image
              src="/assets/nav-apple.png"
              alt="apple logo"
              width={19}
              height={24}
              />
              <span className="text-[16px] font-bold leading-[19px]"> Download for Mac</span>
            </Button>
          </div>
        </header>
  {/* HERO SECTION */}
  <section className="absolute top-[180px] left-[144px] w-[1152px] h-[390px] flex flex-col justify-between z-20 max-md:relative max-md:top-0 max-md:left-0 max-md:px-4 max-md:text-center max-md:items-center">
          {/* text+buttons */}
          <div className="w-[784.08px] h-[306px] flex flex-col justify-between max-md:w-full max-md:h-auto max-md:items-center">
            <h1 className="text-[72px] leading-[72px] font-[700] tracking-[-0.5px] text-[#000000] text-left max-md:text-[40px] max-md:leading-[38px] max-md:text-center">
              A tiny time <br className="max-md:hidden"/> tracker for your 
              <br/>next big project
            </h1>
            {/* buttons */}
            <div className="flex items-center gap-[16px] mt-[30px] max-md:flex-col max-md:w-full max-md:items-center" >
              {/* balck apple button */}
              <Button
                className="w-[250px] h-[54px] rounded-[16px] bg-[#000000] text-white flex items-center justify-center gap-[8px]"
                style={{
                  boxShadow: `0px 40px 40px 0px #00000040,
                                0px 20.25px 20.25px 0px #00000020,

                                0px 11.05px 11.05px 0px #00000012,
                                0px 6.35px 6.35px 0px #0000000A,

                                0px 3.63px 3.63px 0px #00000006,
                                0px 1.92px 1.92px 0px #00000003,

                                0px 0.78px 0.78px 0px #00000001`,
                }}
              >
                <Image
                src="/assets/apple-logo-button.png"
                alt="apple logo"
                width={18}
                height={22.8}/>
                <span className="font-[600] text-[19px] text-white leading-[19px]"> Download for Mac</span>
              </Button>
                {/* Add button content here if needed */}
                {/* <product hunt */}
                <Button className="w-[250px] h-[54px] rounded-[16px] bg-[#FFFFFF] border-[2px] border-[#FF6154] text-[#FF6154] flex items-center justify-between px-[12px]">
                  <div className="w-[31px] h-[31px] bg-[#FF6154] rounded-full flex items-center justify-center">
                  <Image
                    src="/assets/product-hunt-front.png"
                    alt="Product Hunt logo"
                    width={22}
                    height={29}
                  /></div>
                  <div className="flex flex-col items-center justify-center text-center leading-none">
                    <span className="font-[700] text-[9px] leading-[100%]"> FEATURED ON </span>
                    <span className="font-[700] text-[21px] leading-[100%]"> Product Hunt </span>
                  </div>
                  <div
                  className="w-[31px] h-[31px] flex items-center justify-center">
                    <Image
                      src="/assets/product-hunt-back.png"
                      alt="Product Hunt logo"
                      width={22}
                      height={29}
                    />
                  </div>
                </Button>
              </div>
            </div>
          </section>

          {/* image section */}
          <section className="absolute top-[580px] left-[30px] w-[1434px] h-[770px] z-0 max-md:relative max-md:top-[40px] max-md:left-0 max-md:w-full max-md:h-auto max-md:mt-[60px] px-4">
            <Image
                      src="/assets/main-img.png"
                      alt="image"
                      width={1434}
                      height={770}
                      className="w-full h-full object-cover rounded-[32px]"
                    />
          </section>

          {/* feature section */}
          <section className="absolute top-[1399.5px] left-[144px] w-[1152px] flex flex-col justify-between z-20 max-md:relative max-md:top-0 max-md:mt-[80px] max-md:left-0 max-md:w-full max-md:px-4 max-md:gap-8">
            {[
              [
                {icon: '/assets/1st-feture-icon.png', title: 'Hassle-free time tracking', desc: 'Simple and intuitive interface for effortless time management.'},
                {icon: '/assets/2nd-feture-icon.png', title: 'Perfect for freelancers', desc: 'Minimal resource usage ensures your system runs smoothly.'},
                {icon: '/assets/3rd-feture-icon.png', title: 'Useful insights and analytics', desc: 'Detailed insights to help you analyze your productivity.'},
                {icon: '/assets/4th-feture-icon.png', title: 'Quick export to CSV', desc: 'Easily export your data for further analysis.'},
              ],
              [
                {icon: '/assets/5th-feture-icon.png', title: 'Daily limits and notifications', desc: 'Stay on top of your time management with daily limits and reminders.'},
                {icon: '/assets/6th-feture-icon.png', title: 'Menubar extension', desc: 'Lightweight menubar access for quick timers.'},
                {icon: '/assets/7th-feture-icon.png', title: 'Playful customization', desc: 'Customize themes and sounds to suit your workflow.'},
                {icon: '/assets/8th-feture-icon.png', title: 'Ultimate projects', desc: 'Organize projects and tasks with ease.'},
              ],
            ].map((row, i) => (
              <div key={i} className={"flex justify-between w-full max-md:flex-col max-md:items-center max-md:gap-10"}>
                {row.map((item, j) => (
                  <div key={j} className="w-[220px] h-[200px] flex flex-col items-center justify-start gap-4">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={80}
                      height={80}
                    />
                    <div className="w-[212px] h-[67.19px] flex items-center justify-center">
                      <p className="text-[28px] font-[700] leading-[33.6px] text-[#000000] max-md:text-[18px] text-center">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </section>

          {/* download button */}
          <div className="absolute top-[1900.69px] left-[607px] w-[225px] h-[63px] z-20 max-md:relative max-md:top-auto max-md:left-0 max-md:flex max-md:justify-center max-md:w-full max-md:mt-[80px]">
           <Button
                className="w-[250px] h-[54px] rounded-[16px] bg-[#000000] text-white flex items-center justify-center gap-[8px]"
                style={{
                  boxShadow: `0px 40px 40px 0px #00000040,
                                0px 20.25px 20.25px 0px #00000020,

                                0px 11.05px 11.05px 0px #00000012,
                                0px 6.35px 6.35px 0px #0000000A,

                                0px 3.63px 3.63px 0px #00000006,
                                0px 1.92px 1.92px 0px #00000003,

                                0px 0.78px 0.78px 0px #00000001`,
                }}
              >
                <Image
                src="/assets/apple-logo-button.png"
                alt="apple logo"
                width={18}
                height={22.8}/>
                <span className="font-[600] text-[19px] text-white leading-[19px]"> Download for Mac</span>
              </Button>
            </div>

            {/* footer */}
            <section className="absolute top-[2000.69px] left-[472.72px] w-[497.56px] h-[74.28px] flex flex-col items-center justify-center px-[14px] gap-[4px] z-10 max-md:relative max-md:top-auto max-md:left-0 max-md:w-full max-md:px-4 max-md:items-center max-md:mt[40px] max-md:md-[80px]">
              <div className="w-full flex items-center justify-center">
                <Image
                      src="/assets/footer-heart.png"
                      alt="image"
                      width={24}
                      height={22}
                      className="opacity-50"
                    />
              </div>
              <p className="font-[700] text-[20px] leading-[24px] text-[#000000] text-center opacity-50 max:md:text-[16px]">
                Made by freelancers for freelancers
              </p>
              <p className="font-[700] text-[16px] leading-[19px] text-[#000000] text-center opacity-30 max:md:text-[14px]">
                This is an Anyday Inc Test Project Inspired by trycoffee.co
              </p>
            </section>
      </div>
    </div>
  );
} 
