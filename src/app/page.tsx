import Header from '@/components/header';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden border-t-8 border-primary">
      <Header />
      <main className="flex-1">
        <section className="relative min-h-[calc(100vh-104px)] w-full flex items-center justify-center">
          <div className="absolute inset-0 dashed-grid opacity-50"></div>
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-20">
            <div className="border-2 border-primary p-2 mb-8">
              <div className="border-2 border-primary p-2">
                <h1 className="text-5xl font-black leading-tight tracking-tighter md:text-7xl lg:text-8xl px-4 py-2">
                  HALWA.<br/>REIMAGINED.
                </h1>
              </div>
            </div>
            <h2 className="mt-4 max-w-2xl text-base font-normal leading-normal text-gray-600 md:text-lg">
              Experience traditional halwa crafted with premium ingredients for the modern palate.
            </h2>
            <a className="mt-8 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 bg-primary text-white text-base font-bold leading-normal tracking-wide transition-transform hover:scale-105" href="#products">
              <span className="truncate">Explore Our Collection</span>
            </a>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-gray-200" id="products">
          <div className="text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Our Collection</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="group relative flex flex-col overflow-hidden border-2 border-primary">
              <div className="aspect-square w-full overflow-hidden">
                <img alt="A dark, moody shot of pistachio halwa in premium packaging." className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAfgCVQ8A6tDV4LzmsZdFUFkopBlm8e8fb_mD7WqQ8N7XAWSz-P42beIVFY-4ohSJL0VXGzzG8Bc4nn0KMKrdLOH0S5uqopZ56xZUHduebcTFsGKmm8BqdzFo8bCUOvbe--iumrI0GjagM2SRinS1s7dd_tb7QK3J0JKmUzBp4U1JwSQWQDwDvhb2_73KP-RpcWWo9ax-3MlFA9cwMB4YBJdqr_SrW4rU79A1lfoE-ma_hhP-1eZXhbtDuRM-wv-RtPyJfSS28p9A" />
              </div>
              <div className="flex-1 p-4 border-t-2 border-primary bg-white">
                <p className="text-lg font-bold leading-tight">Pistachio Noir</p>
              </div>
            </div>
            <div className="group relative flex flex-col overflow-hidden border-2 border-primary">
              <div className="aspect-square w-full overflow-hidden">
                <img alt="A vibrant shot of saffron halwa glistening under light." className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFJxrH-fgSqsgMWHsXdP-E3l-6rlJzoBAfZny_hDpw4e8F_wYk5Sc7EFI_3y04kAMN3CsdJgCyKysr0bfe3S7IHHbxNLJSGSC-PTqmRXGtxAXHgcpuSaI-07q73ikHxA4t_s4QFfRHIvqOe80hNzixDcmYo5eACylYpRjU2L0v7oxmp37bHUCyemNiBmE2Xpkm350dUhDdSyuPsRGLOu7QoNaeqzP_4sSL9gavXeej4N8of5WRyaRNZX0kB262YD90hAT6rowKA4s" />
              </div>
              <div className="flex-1 p-4 border-t-2 border-primary bg-white">
                <p className="text-lg font-bold leading-tight">Saffron Gold</p>
              </div>
            </div>
            <div className="group relative flex flex-col overflow-hidden border-2 border-primary">
              <div className="aspect-square w-full overflow-hidden">
                <img alt="Creamy almond halwa shown with whole almonds." className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBsrLZkuW3rFR3X1g6PZyjcJvviVte8V1tqiZmcIaxLAFxuQmpzvOQMws_HBWr4NMH-HCRS3JzRM6xR1FCVQtEC_w54b8Jl0XiQSrCNDylB9Vu86TZPUsTofwZ8VFoMT6DSJTG8NI58YfmVEHyf5BrMA2VB4eyMqWZWQEbRgL3AWDli3RB-eM7AH5H2a-oa5unaM2NQwCztRLBJkfNLPM5bZRkC_7u0DOxbvCd7zyLkdKxgJgmuGQzEsh2j4AHzB3XgxY4xBQOFXQ" />
              </div>
              <div className="flex-1 p-4 border-t-2 border-primary bg-white">
                <p className="text-lg font-bold leading-tight">Almond Crème</p>
              </div>
            </div>
            <div className="group relative flex flex-col overflow-hidden border-2 border-primary">
              <div className="aspect-square w-full overflow-hidden">
                <img alt="Delicate rose petal halwa with subtle pink hues." className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEHNz2Osd817HymFIoR0GM3bJBMprw49Efs7XHP5gatLbdUahMSw5Dl7Dub0L3ALhyV2nWxdm8nl5YwWG8Lp-KLPuvremjtd_TqcMWn2q7-fflviGZ17u4wlw_sT9wzH5NvPrApesd24iOdU9dQS6CmdK5rKxzqeya7tAsIYEk8PYBWz3xRewpMhE1Be06wm98J5t2zhy66fZp71cjLXRgmNPCeLcyqS1_JDF6HVgQGEA6dlGqXmDgBIWxOC6DLm9qb1WSLjJl29k" />
              </div>
              <div className="flex-1 p-4 border-t-2 border-primary bg-white">
                <p className="text-lg font-bold leading-tight">Rose Petal Delight</p>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full bg-background-dark text-white dashed-grid-dark">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8" id="story">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="order-2 lg:order-1">
                <h1 className="text-4xl font-black leading-tight tracking-tighter md:text-5xl">
                  Tradition, Perfected.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
                  Our story begins with a passion for authentic flavors and a dedication to quality. We source the finest ingredients and use time-honored techniques to create a halwa that is both nostalgic and contemporary. Every batch is a testament to our commitment to excellence and culinary art.
                </p>
                <button className="mt-8 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 border-2 border-primary text-primary text-base font-bold leading-normal tracking-wide transition-all hover:bg-primary hover:text-white">
                  <span className="truncate">Learn More</span>
                </button>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-w-4 aspect-h-3 overflow-hidden border-2 border-primary">
                  <img alt="A single, powerful image showing the hands of a chef carefully preparing halwa." className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfag4ANdc8haQFIXHGg_j-UVZh_p9a9fqraA1pZLmHRW124pwuqQ4BXuOimNOX26ItPxO5B37PaiwqwSZxrHBrbZSLVWgeayY_4yJzzaSzhwXKqbabgAEe_56eX7WK52iGDDMu0s1GjlaDs_CeuDzUR303f8gB81FmmndDJAyHKaiK0XBf_sNqII0VzJ4_fQQTj--YXZ7salok5u62xBpsv2yDKXfew1ydZ5Kt7gH1jbNn7Ytp7IgcsIigsRhsQU4XftlgoT16fHk" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-white py-16 sm:py-24 border-t border-gray-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Begin Your Inquiry</h2>
              <p className="mt-4 max-w-2xl mx-auto text-base text-gray-600">A seamless process to get our premium halwa from our kitchen to yours.</p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 text-center md:grid-cols-3 md:gap-12">
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary text-primary">
                  <span className="material-symbols-outlined text-3xl">grid_view</span>
                </div>
                <h3 className="mt-6 text-lg font-bold">1. Browse Products</h3>
                <p className="mt-2 text-sm text-gray-500">Explore our curated collection of artisanal halwa.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary text-primary">
                  <span className="material-symbols-outlined text-3xl">touch_app</span>
                </div>
                <h3 className="mt-6 text-lg font-bold">2. Tap to Inquire</h3>
                <p className="mt-2 text-sm text-gray-500">Use the WhatsApp button to start a direct conversation.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary text-primary">
                  <span className="material-symbols-outlined text-3xl">chat</span>
                </div>
                <h3 className="mt-6 text-lg font-bold">3. Chat With Us</h3>
                <p className="mt-2 text-sm text-gray-500">Our team will assist you with your order and any questions.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}