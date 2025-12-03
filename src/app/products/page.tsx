import React from 'react';
import Link from 'next/link';

const ProductsPage = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <div className="flex h-full grow flex-col">
        <main className="flex flex-1 justify-center px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-5">
          <div className="flex flex-col w-full max-w-[1280px]">
            <header className="flex items-center justify-between whitespace-nowrap border-b border-border-color px-4 py-4 md:px-10 md:py-5">
              <div className="flex items-center gap-4">
                <img alt="INWA logo" className="h-10 w-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEiWY285FSAXsBOZHrJNsZnjINo3sDtyCBJgIJ6A5VmFrtSjY0pp9FZZDlC4u3h4IU4WzgLct0G8rj1y8JDUakIpnq2nEHZaOHrNZZp02V76644L3poxkNvhftb4wnqpXoyGs_St6rotAw4uKHLKxd4xrNBBEqIS1JBnMIcAYmq-wfe2AGTUwwLywAufbs2_JOCdH6FZCsgRLe7aV-YO8LFdyIwoBt1aJ_-4YmBeVOl59e6Ruh8FxMCIAZ8x8e-diJjSjticHalnQ" />
                <h2 className="text-text-color text-lg font-bold leading-tight tracking-[-0.015em]">INWA</h2>
              </div>
              <nav className="hidden md:flex flex-1 justify-end">
                <div className="flex items-center gap-9">
                  <Link href="/" className="text-text-color text-sm font-medium leading-normal hover:text-primary transition-colors">Home</Link>
                  <a className="text-text-color text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">About Us</a>
                  <a className="text-primary text-sm font-bold leading-normal" href="#">Products</a>
                  <Link href="/contact" className="text-text-color text-sm font-medium leading-normal hover:text-primary transition-colors">Contact</Link>
                </div>
              </nav>
            </header>
            <div className="my-8 text-center px-4 py-16">
              <h1 className="text-text-color text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl">OUR COLLECTION</h1>
              <p className="text-text-color/70 text-base font-normal leading-normal mt-4 max-w-2xl mx-auto">Select a product to start an inquiry on WhatsApp. Discover our premium collection of artisanal halwa, crafted for the modern palate.</p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8 p-4" id="products">
              <div className="flex flex-col gap-4 group border-2 border-primary rounded-xl p-4">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA8PWBmg-Hr5L5B73Cy0kgoIOB8TU1nrhmf2pqU5misYxCeAytGOVRFyNvhLxDGedM9GlDaHJz1YxD7nNahQXmJh0Fxs8D8tHUIEgO-EwYBNUJfYh6y6fSSJowW3caTKHZD3vWdjZu-MZKQy_fFH7WGzdC3870kaepTh6NaJuZIzXgdqaf4zBPlXvqfy3EdYJNlrf21gMVXTD60f-JdHkfOcFEw7z_2_V0GQOyI1Q43B6ReEzD4ppuMDFminQdJ1kKtFB8_Bi6EDqE")' }}></div>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-text-color text-lg font-medium leading-normal">Halwa Gift Cubes - Saffron Infused</p>
                  <p className="text-text-color/70 text-sm font-normal leading-normal">Elegant, bite-sized cubes perfect for gifting.</p>
                  <a className="inline-flex items-center justify-center gap-2 mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90" href="#">
                    <span className="material-symbols-outlined text-base">chat_bubble</span> Inquire via WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-4 group border-2 border-primary rounded-xl p-4">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCiALjHnH1-SJiUII4ritAW4_a6Ksw5TasFmHmwL_JSgNBHFouvA09r27loaFRzkB6xiDUgoUXUImaIHfNAf8U16mlb5xJ0naYkXbI8ZFPEmizifp03P7a_bjfpSx9iDoc_V7GkQreeLOTf5eq03eHohbzRikCqfWKqi-sGBwMKlorFJaSefrW6_T6LydktyPLWeIvjLUA_pZS776-hi29o5kjpR-ionD1_xHwh5-xEVXwtIR-Ll7Fj8A9yJCuhIhNraDFCK-YnYoE")' }}></div>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-text-color text-lg font-medium leading-normal">Classic Halwa - 1kg Pouch</p>
                  <p className="text-text-color/70 text-sm font-normal leading-normal">Our timeless classic, rich with premium pistachios.</p>
                  <a className="inline-flex items-center justify-center gap-2 mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90" href="#">
                    <span className="material-symbols-outlined text-base">chat_bubble</span> Inquire via WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-4 group border-2 border-primary rounded-xl p-4">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCnKUwt9bMzJM1Ls2wL9xILJw2-eoaUv3ykPe2zN7Hb2oJYPgTn0jDFbjArSpQhKmUNsPtf_ktuMbklZlh1LdDfN7TxRrejuKrDnX96Uj1s0C1uNROd0rJpdllTPJjwoRyr4JQ7DvHJmajqj1konm5Ks_LDUICfD18YALl4n1OBr8XEDkBRnaQ1BAg7Eag5312cIUU37qPuORUatODTsuw_XetpYlMuOyws903mjhDocsEXGE4UPA_RU5bsSq1T3cOf5QcDCsoG-L4")' }}></div>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-text-color text-lg font-medium leading-normal">Assorted Flavors Gift Box</p>
                  <p className="text-text-color/70 text-sm font-normal leading-normal">A curated selection of our finest halwa flavors.</p>
                  <a className="inline-flex items-center justify-center gap-2 mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90" href="#">
                    <span className="material-symbols-outlined text-base">chat_bubble</span> Inquire via WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-4 group border-2 border-primary rounded-xl p-4">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCfpR-jcI7wyeO28sVbJqGvYLFsV4iH29NQ17QJI-loyptakAM-Pg1dCm61V8L_-LRaN4yrME8Sexd18tMzUUlaNxbTRl0hom8A95EF1KoVH6P7UyQhIzzColT0T28-B0g4QXWF-q-9TDjFA2-gmfb-INpn-OHHRig2G5KfWbjWujdV1sf4kgV-4RVlyHBhxRI3QiNtPp6VaHRoL8VhXTcWixQJ08Vtd-YR-wO6N1SFyiZlJ1Xv9RJ96cc_L8aoQtfdeqHVCTp78j0")' }}></div>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-text-color text-lg font-medium leading-normal">Halwa Gift Cubes - Rose Petal</p>
                  <p className="text-text-color/70 text-sm font-normal leading-normal">Delicate and aromatic, infused with real rose petals.</p>
                  <a className="inline-flex items-center justify-center gap-2 mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90" href="#">
                    <span className="material-symbols-outlined text-base">chat_bubble</span> Inquire via WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-4 group border-2 border-primary rounded-xl p-4">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDjnb_3Va97mElf2fe7erDApuM7y3yeLv3XhiiLRF_1tvBiRGvfFJCtIhwiZ-IsoSzJY4KD4spFvlDP6eBMQdTx2UjWfHdbh7ia-5VtSjHMjsK4x1Ndue6hk5q6ByeF0Jy3ZeKUXjcFgTuZ-k-5sabC3HPHfyPYPrJNlXK0-FSuCSutJhvTMQgASMqBdGkCPFijiVlKL-OG01ZbOzn5NFAAZesOXLj_PXDxGrvd5ttsa1jK9xvJc7KrSgN-2lDC578NuyysQ7xXu1k")' }}></div>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-text-color text-lg font-medium leading-normal">Almond Halwa - 1kg Pouch</p>
                  <p className="text-text-color/70 text-sm font-normal leading-normal">A creamy blend of almonds and fragrant cardamom.</p>
                  <a className="inline-flex items-center justify-center gap-2 mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90" href="#">
                    <span className="material-symbols-outlined text-base">chat_bubble</span> Inquire via WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-4 group border-2 border-primary rounded-xl p-4">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD4O2KxGlcu3U-x4TiIt2zj842EsrU42-lybR6U4hFkLu6V2t6CHGq86URLJwdm4z69YTPlmPfqeQDgKZgDIo7knYK0llP6zh5YMkFyMezl5l9KI2m1BkcNcU6Vr0uqg6bpeFN1LPOl7GJghdBvedxq7yCENSwGKfQ2-WNjwM7vsrN-swfJncn-bJ0pKrQCWLL_OIJqzSxTr_yJKkRoviUdlLLxeWaCphscnMafB-wf-dYK62NxKPDxrO4nhVDjXqNgROKsPCtlfZA")' }}></div>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-text-color text-lg font-medium leading-normal">Luxury Tasting Collection</p>
                  <p className="text-text-color/70 text-sm font-normal leading-normal">Experience the full range of our artisanal creations.</p>
                  <a className="inline-flex items-center justify-center gap-2 mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90" href="#">
                    <span className="material-symbols-outlined text-base">chat_bubble</span> Inquire via WhatsApp
                  </a>
                </div>
              </div>
            </div>
            <footer className="flex flex-col gap-8 px-5 py-16 text-center border-t border-border-color mt-16 @container">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 @[480px]:flex-row @[480px]:justify-around">
                <a className="text-text-color/70 hover:text-primary text-base font-normal leading-normal min-w-40 transition-colors" href="#">Terms of Service</a>
                <a className="text-text-color/70 hover:text-primary text-base font-normal leading-normal min-w-40 transition-colors" href="#">Privacy Policy</a>
                <a className="text-text-color/70 hover:text-primary text-base font-normal leading-normal min-w-40 transition-colors" href="#">Contact Us</a>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                <a href="#">
                  <img alt="Instagram Logo" className="h-6 w-6 text-text-color/70 hover:text-primary transition-colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRgEGJ7Lvf8Zn9BCA6k-LKmUqM_-br7UIupoSR3xngy1OQejGlKw55L-0n77FUZ_UUxjhtZch4UALe50p-zaCIzJfLam3zOgpAbb8n8frhmWgS5FJJhrgtCeScZh99hORUJ2vOlGt-0maarfYmztn6jfZ6s146egAhnFyq_ATv4oYWwpC7YCT8BDLOnU1MNcSph8VMRwAnZAksmJeK1V3NrtKlU79nitW5vzEqNO6FM06Ux1JV2VlcVkot8_-ZWJQYfqeRudzzEuI" />
                </a>
                <a href="#">
                  <img alt="Facebook Logo" className="h-6 w-6 text-text-color/70 hover:text-primary transition-colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZpMpPjm3Wb3nq--BPsgtpiepYzNtA9l6wgjZiFL8bRxWqmB-mVJaxEEgcBV9D3vZk455Dz9bWTZB6XmT16Cwxwf29kROZTCtKzFhcxIu7nNdlhacFddI2Qm86Uw1nWEpUbgWXXZvl8Z7wiNayu_4qPDFha4216QiTKAeCbSMong6uxpYvaIF-tFjVAIuRLN7pzGOZoW6v9aAVfkBXyFD5BvhFtYFcD7ZhVwL1QwYOv7fQ1Y1fOhw4tDSU5WKwlDZLubVr4E61nQo" />
                </a>
                <a href="#">
                  <img alt="Twitter Logo" className="h-6 w-6 text-text-color/70 hover:text-primary transition-colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqdnPySucmLS8_eSWiKlToYXNw2_ovd17C3SKameb6bXrjZuvpOsj7HaMenggDAHjAanPf8Y1ffuR1S9MUE90Qd99xKEmbTzi_8kgpRVUgvCl2UI_4Gq1d6W7v6HAwWFfZp2H8s_zv2KHNNJJ7eFP8UK3X0gyyVb4Qi76R7i10pMkXoYARBQ0A-uDiOpty4uJHTTMBVHMtGJseDj-eiyizzf9qgW0-SwR_QpVkNbpMF5Debg54UVQzHIraEXYgurphoxI9wX_N7cw" />
                </a>
              </div>
              <p className="text-text-color/70 text-sm font-normal leading-normal">© 2024 INWA. All Rights Reserved.</p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;