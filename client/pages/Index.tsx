import Header from '../components/Header';
import { Link } from 'react-router-dom';

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-black text-background py-32 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Hero Text */}
            <div className="relative z-10">
              <h1 className="font-oswald font-bold text-[110px] leading-[120px] uppercase text-background mb-6">
                Revive Your Coffee Love
              </h1>
              <p className="text-background text-lg mb-8">
                Coffee contains caffeine, a natural stimulant that can help
                increase alertness and reduce fatigue. It also contains
                antioxidants and other beneficial compounds. Try 1 for free now.
              </p>
              <a 
                href="/about" 
                className="inline-block bg-background text-black border border-black rounded-md px-16 py-4 font-semibold uppercase hover:bg-gray-100 transition-colors"
              >
                view more details
              </a>
            </div>
            
            {/* Hero Image */}
            <div className="relative">
              <img 
                src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6448f1f0c5a8a12093bfddfb_Coffee_Png.webp" 
                alt="Coffee Cup" 
                className="w-full h-auto rounded-md"
              />
              <img 
                src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6443d1eaea3c13774b0f739e_Stamp.webp" 
                alt="Coffee Stamp" 
                className="absolute bottom-[5%] left-0 w-[35%] h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Blends Section */}
      <section id="products" className="py-32">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="text-center mb-16">
            <div className="bg-amber-100 border-2 border-amber-800 rounded-xl p-6 mb-8 inline-block">
              <p className="text-amber-800 font-bold text-lg mb-2">
                FREE TRIAL: Click any coffee below to get your 250g package FREE!
              </p>
            </div>
            <h2 className="font-oswald font-bold text-6xl uppercase mb-6">
              CHOOSE YOUR FREE COFFEE
            </h2>
            <p className="text-lg mb-12">
              Hot, Cold, Sweet or straight up, we've got the brew for you. Try any blend completely FREE!
            </p>
            <a 
              href="/shop" 
              className="inline-block border border-black rounded-md px-16 py-4 font-semibold uppercase hover:bg-black hover:text-background transition-colors"
            >
              All Product
            </a>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Frappe */}
            <Link to="/product/frappe" className="border-b border-gray-200 pb-8 text-center px-12 block hover:bg-gray-50 transition-colors cursor-pointer relative">
              <div className="absolute top-4 right-4 bg-amber-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                FREE TRIAL
              </div>
              <h3 className="font-oswald font-bold text-6xl uppercase mb-4">Frappe</h3>
              <div className="text-lg mb-2">$ 85.41 USD</div>
              <div className="text-amber-800 font-bold text-lg mb-6">Get 250g FREE!</div>
              <div className="mb-8">
                <img
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443cf646a788f7a5e1603fc_1.png"
                  alt="Frappe"
                  className="w-full h-auto"
                />
              </div>
            </Link>

            {/* Black */}
            <Link to="/product/black" className="border-b border-gray-200 pb-8 text-center px-12 block hover:bg-gray-50 transition-colors cursor-pointer relative">
              <div className="absolute top-4 right-4 bg-amber-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                FREE TRIAL
              </div>
              <h3 className="font-oswald font-bold text-6xl uppercase mb-4">Black</h3>
              <div className="text-lg mb-2">$ 85.41 USD</div>
              <div className="text-amber-800 font-bold text-lg mb-6">Get 250g FREE!</div>
              <div className="mb-8">
                <img
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440dd4fe024b168d5698340_2.png"
                  alt="Black Coffee"
                  className="w-full h-auto"
                />
              </div>
            </Link>

            {/* Nitro */}
            <Link to="/product/nitro" className="border-b border-gray-200 pb-8 text-center px-12 block hover:bg-gray-50 transition-colors cursor-pointer relative">
              <div className="absolute top-4 right-4 bg-amber-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                FREE TRIAL
              </div>
              <h3 className="font-oswald font-bold text-6xl uppercase mb-4">Nitro</h3>
              <div className="text-lg mb-2">$ 85.41 USD</div>
              <div className="text-amber-800 font-bold text-lg mb-6">Get 250g FREE!</div>
              <div className="mb-8">
                <img
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443cf9b515652bef9924cc2_3.png"
                  alt="Nitro Coffee"
                  className="w-full h-auto"
                />
              </div>
            </Link>

            {/* White */}
            <Link to="/product/white" className="border-b border-gray-200 pb-8 text-center px-12 block hover:bg-gray-50 transition-colors cursor-pointer relative">
              <div className="absolute top-4 right-4 bg-amber-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                FREE TRIAL
              </div>
              <h3 className="font-oswald font-bold text-6xl uppercase mb-4">White</h3>
              <div className="text-lg mb-2">$ 85.41 USD</div>
              <div className="text-amber-800 font-bold text-lg mb-6">Get 250g FREE!</div>
              <div className="mb-8">
                <img
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440de168bd66b45896a727c_6.png"
                  alt="White Coffee"
                  className="w-full h-auto"
                />
              </div>
            </Link>

            {/* Brew */}
            <Link to="/product/brew" className="border-b border-gray-200 pb-8 text-center px-12 block hover:bg-gray-50 transition-colors cursor-pointer relative">
              <div className="absolute top-4 right-4 bg-amber-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                FREE TRIAL
              </div>
              <h3 className="font-oswald font-bold text-6xl uppercase mb-4">Brew</h3>
              <div className="text-lg mb-2">$ 85.41 USD</div>
              <div className="text-amber-800 font-bold text-lg mb-6">Get 250g FREE!</div>
              <div className="mb-8">
                <img
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440ddcde024b181d7698e58_5.png"
                  alt="Brew Coffee"
                  className="w-full h-auto"
                />
              </div>
            </Link>

            {/* Mocha */}
            <Link to="/product/mocha" className="border-b border-gray-200 pb-8 text-center px-12 block hover:bg-gray-50 transition-colors cursor-pointer relative">
              <div className="absolute top-4 right-4 bg-amber-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                FREE TRIAL
              </div>
              <h3 className="font-oswald font-bold text-6xl uppercase mb-4">Mocha</h3>
              <div className="text-lg mb-2">$ 85.41 USD</div>
              <div className="text-amber-800 font-bold text-lg mb-6">Get 250g FREE!</div>
              <div className="mb-8">
                <img
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440ddc171a6693e48366a07_4.png"
                  alt="Mocha Coffee"
                  className="w-full h-auto"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Free Trial Offer Section */}
      <section className="bg-amber-50 py-20 border-t-4 border-b-4 border-amber-800">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-12 border-4 border-amber-800">
            <div className="text-center mb-12">
              <div className="inline-block bg-amber-800 text-white px-6 py-2 rounded-full font-bold text-lg mb-6 animate-pulse">
                LIMITED TIME OFFER
              </div>
              <h2 className="font-oswald font-bold text-5xl lg:text-7xl uppercase text-black mb-6">
                TRY ANY COFFEE
                <span className="block text-amber-800">100% FREE</span>
              </h2>
              <div className="bg-amber-100 border-2 border-amber-800 rounded-xl p-8 mb-8">
                <p className="text-2xl font-bold text-black mb-4">
                  Get 1 full package (250g) of premium coffee absolutely FREE!
                </p>
                <p className="text-lg text-gray-700">
                  Experience the quality of our premium coffee with zero risk.
                  Choose any blend, try it completely free, and discover why thousands love our coffee.
                </p>
              </div>
            </div>

            {/* How it Works */}
            <div className="mb-12">
              <h3 className="font-oswald font-bold text-3xl uppercase text-center mb-8">
                How to Get Your FREE Coffee
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center bg-amber-50 rounded-xl p-6">
                  <div className="bg-amber-800 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                    1
                  </div>
                  <h4 className="font-oswald font-bold text-xl uppercase mb-3">Choose Your Coffee</h4>
                  <p className="text-gray-700">
                    Select ANY coffee from our collection above. Frappe, Black, Nitro, White, Brew, or Mocha - your choice!
                  </p>
                </div>
                <div className="text-center bg-amber-50 rounded-xl p-6">
                  <div className="bg-amber-800 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                    2
                  </div>
                  <h4 className="font-oswald font-bold text-xl uppercase mb-3">Add to Cart</h4>
                  <p className="text-gray-700">
                    Click on your chosen coffee, then click "Add to Cart". The free offer will be automatically applied at checkout.
                  </p>
                </div>
                <div className="text-center bg-amber-50 rounded-xl p-6">
                  <div className="bg-amber-800 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                    3
                  </div>
                  <h4 className="font-oswald font-bold text-xl uppercase mb-3">Enjoy FREE</h4>
                  <p className="text-gray-700">
                    We'll ship your 250g package completely free. No hidden costs, no subscriptions, just premium coffee!
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-stone-50 rounded-xl p-8 mb-8">
              <h3 className="font-oswald font-bold text-2xl uppercase text-center mb-6">
                Frequently Asked Questions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-lg mb-2">Is this really completely free?</h4>
                  <p className="text-gray-700 text-sm">
                    Yes! No hidden costs, no shipping fees, no subscriptions. We cover everything because we believe in our coffee quality.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Can I choose any coffee type?</h4>
                  <p className="text-gray-700 text-sm">
                    Absolutely! Pick any of our 6 premium blends: Frappe, Black, Nitro, White, Brew, or Mocha.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">How much coffee do I get?</h4>
                  <p className="text-gray-700 text-sm">
                    You get a full 250g package - enough for 15-20 cups of premium coffee, depending on your brewing method.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Will I be charged later?</h4>
                  <p className="text-gray-700 text-sm">
                    Never! This is a one-time free sample with no future obligations or automatic subscriptions.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">How long does shipping take?</h4>
                  <p className="text-gray-700 text-sm">
                    Free shipping takes 3-5 business days within the Netherlands, 5-7 days to other EU countries.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Can I order more than one?</h4>
                  <p className="text-gray-700 text-sm">
                    This offer is limited to 1 free package per household to ensure everyone gets to try our amazing coffee.
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <div className="bg-amber-100 border-2 border-amber-800 rounded-xl p-6 mb-6">
                <p className="text-amber-800 font-bold text-lg">
                  Limited time offer - Only while supplies last!
                </p>
                <p className="text-amber-700">
                  Join over 10,000 coffee lovers who have already claimed their free sample
                </p>
              </div>
              <a
                href="#products"
                className="inline-block bg-amber-800 hover:bg-amber-900 text-white font-bold text-xl px-12 py-4 rounded-full uppercase transition-colors shadow-lg"
              >
                Go Back and Choose Your FREE Coffee
              </a>
              <p className="text-gray-600 text-sm mt-4">
                Click any coffee product above to start your free trial
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Caffeine Infused Delight Section */}
      <section className="bg-black text-background py-32">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="text-center px-48">
            <h2 className="font-oswald font-bold text-[80px] leading-[104px] uppercase mb-12">
              Caffeine Infused Delight
            </h2>
            <p className="text-lg">
              Coffee can be enjoyed in a variety of forms, from a simple cup
              of black coffee to more elaborate drinks like lattes and
              cappuccinos. It is a popular social beverage and often enjoyed
              as a part of social gatherings, meetings, or alone as a moment
              of relaxation.
            </p>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="relative h-[650px] overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6448aa4eef4ef804468a4158_pexels-kelly-2853794-3840x2160-24fps-poster-00001.jpg"
        >
          {/* Add video source when available */}
        </video>
      </section>

      {/* What Makes Our Coffee Best Section */}
      <section className="bg-black text-background py-32">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Content */}
            <div className="sticky top-24">
              <h2 className="font-oswald font-bold text-6xl uppercase mb-12">
                What makes our coffee best?
              </h2>
              <p className="text-lg">
                Coffee can be served hot or cold and can be prepared in a
                variety of ways, such as drip brewing, French press,
                espresso, and more. The flavor and strength of the coffee
                depend on the type of beans used, the roasting process,
                and the brewing method.
              </p>
            </div>

            {/* Right Features */}
            <div className="space-y-8">
              {/* Organic Coffee */}
              <div className="border-b border-gray-600 pb-14 px-12">
                <h3 className="font-oswald font-bold text-4xl uppercase mb-6">Organic Coffee</h3>
                <ul className="space-y-3 pl-5">
                  <li className="list-disc">Pure flavor</li>
                  <li className="list-disc">Natural taste</li>
                  <li className="list-disc">Chemical-free beans</li>
                  <li className="list-disc">Sustainable farming</li>
                </ul>
              </div>

              {/* Fresh Roasted */}
              <div className="border-b border-gray-600 pb-14 px-12">
                <h3 className="font-oswald font-bold text-4xl uppercase mb-6">Fresh Roasted</h3>
                <ul className="space-y-3 pl-5">
                  <li className="list-disc">Full-bodied flavor</li>
                  <li className="list-disc">Aromatic beans</li>
                  <li className="list-disc">High-quality roast</li>
                  <li className="list-disc">Fresh aroma</li>
                </ul>
              </div>

              {/* Original Taste */}
              <div className="border-b border-gray-600 pb-14 px-12">
                <h3 className="font-oswald font-bold text-4xl uppercase mb-6">Original Taste</h3>
                <ul className="space-y-3 pl-5">
                  <li className="list-disc">Classic flavor</li>
                  <li className="list-disc">Authentic taste</li>
                  <li className="list-disc">Original recipe</li>
                  <li className="list-disc">Traditional blend</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-oswald font-bold text-6xl uppercase">Our Testimonial</h2>
          </div>
          
          <div className="text-center max-w-4xl mx-auto">
            <div className="text-6xl mb-8 text-amber-800">"</div>
            <p className="text-xl mb-8 px-4">
              "I'm a very stubborn person. I think it has helped me
              over my career. I'm sure it has hindered me at times as
              well, but not too many times. I know that if I set my
              mind to do something, I will achieve it."
            </p>
            <h3 className="font-oswald font-bold text-4xl uppercase mb-2">Ann Den Smith</h3>
            <div className="text-xl uppercase">Manager</div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-black text-background py-32">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-oswald font-bold text-6xl uppercase">Our Recent Posts</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Blog Post 1 */}
            <div>
              <a href="/post/coffee-fuel-for-productivity-and-focus">
                <img 
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443c2902b1b537f645d07c9_6443ba54668ffdf536cf1eb6_1-p-500%20(8).png" 
                  alt="Coffee blog post" 
                  className="w-full h-auto rounded-md mb-5"
                />
              </a>
              <div className="pt-5">
                <a href="/post/coffee-fuel-for-productivity-and-focus">
                  <h3 className="font-oswald font-bold text-2xl uppercase">
                    Coffee: Fuel for Productivity and focus
                  </h3>
                </a>
              </div>
            </div>

            {/* Blog Post 2 */}
            <div>
              <a href="/post/the-culture-and-history-of-coffee">
                <img 
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443c046ea3c139d2e0e60b8_6443ba54668ffdf536cf1eb6_1-p-500%20(4).png" 
                  alt="Coffee blog post" 
                  className="w-full h-auto rounded-md mb-5"
                />
              </a>
              <div className="pt-5">
                <a href="/post/the-culture-and-history-of-coffee">
                  <h3 className="font-oswald font-bold text-2xl uppercase">
                    The Culture and History of Coffee.
                  </h3>
                </a>
              </div>
            </div>

            {/* Blog Post 3 */}
            <div>
              <a href="/post/coffee-a-stimulant-for-creativity">
                <img 
                  src="https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443c035f2864aedbfe59c8d_6443ba54668ffdf536cf1eb6_1-p-500%20(3).png" 
                  alt="Coffee blog post" 
                  className="w-full h-auto rounded-md mb-5"
                />
              </a>
              <div className="pt-5">
                <a href="/post/coffee-a-stimulant-for-creativity">
                  <h3 className="font-oswald font-bold text-2xl uppercase">
                    Coffee: A Stimulant for Creativity.
                  </h3>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-0">
          <a href="https://www.instagram.com/peacefulqode/" target="_blank" rel="noopener" className="relative group">
            <img 
              src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6440dbe394b643939a28997d_6-p-500.webp" 
              alt="Instagram Image" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 right-2 text-background text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
              IG
            </div>
          </a>
          <a href="https://www.instagram.com/peacefulqode/" target="_blank" rel="noopener" className="relative group">
            <img 
              src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6440dbe387dd93ae4f41e4c9_5-p-500.webp" 
              alt="Instagram Image" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 right-2 text-background text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
              IG
            </div>
          </a>
          <a href="https://www.instagram.com/peacefulqode/" target="_blank" rel="noopener" className="relative group">
            <img 
              src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6440dbe240b8f9fa46436b0e_4-p-500.webp" 
              alt="Instagram Image" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 right-2 text-background text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
              IG
            </div>
          </a>
          <a href="https://www.instagram.com/peacefulqode/" target="_blank" rel="noopener" className="relative group">
            <img 
              src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6440dbe2d53af6317ea70c4b_1-p-500.webp" 
              alt="Instagram Image" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 right-2 text-background text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
              IG
            </div>
          </a>
          <a href="https://www.instagram.com/peacefulqode/" target="_blank" rel="noopener" className="relative group">
            <img 
              src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6440dbe203c9015aec4e29a0_2-p-500.webp" 
              alt="Instagram Image" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 right-2 text-background text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
              IG
            </div>
          </a>
          <a href="https://www.instagram.com/peacefulqode/" target="_blank" rel="noopener" className="relative group">
            <img 
              src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/6440dbe271a669771836466d_3-p-500.webp" 
              alt="Instagram Image" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 right-2 text-background text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
              IG
            </div>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-background pt-24">
        <div className="border-b border-gray-600 pb-16 ml-[-12px] flex flex-col justify-center items-start">
          <div className="max-w-[1400px] mx-auto px-4">
            <div className="grid grid-cols-1 gap-10" style={{margin: '-19px -65px 0 23px'}}>
              {/* Center Logo */}
              <div className="text-center" style={{margin: '0 30px 0 2px'}}>
                <img
                  src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/646b51cfa94bf985becf7a2c_footer_Coffe_logo%20(1).svg"
                  alt="Footer Logo"
                  className="w-[44%] mx-auto mb-5 pl-[1px] max-w-[95%]"
                />
                <p className="text-center">
                  Hot, Cold, Sweet or straight up, we've got the brew for you.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center py-4">
          <div className="max-w-[1400px] mx-auto px-4">
            <p>
              © Powered by{' '}
              <a href="https://webflow.com/" target="_blank" rel="noopener" className="hover:underline">
                Webflow
              </a>
              {' '}created by{' '}
              <a href="https://peacefulqode.com/" target="_blank" rel="noopener" className="hover:underline">
                PeacefulQode
              </a>
              .
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
