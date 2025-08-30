import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

interface ProductInfo {
  name: string;
  price: string;
  image: string;
  description: string;
  composition: string[];
  usage: string[];
  benefits: string[];
  brewingInstructions: string[];
}

const productData: Record<string, ProductInfo> = {
  frappe: {
    name: "Frappe",
    price: "85.41",
    image: "https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443cf646a788f7a5e1603fc_1.png",
    description: "A refreshing iced coffee beverage blended with milk and topped with whipped cream. Our signature frappe combines premium espresso with smooth textures for the perfect cold coffee experience.",
    composition: [
      "Premium Arabica coffee beans",
      "Fresh whole milk",
      "Natural vanilla extract",
      "Organic cane sugar",
      "Fresh whipped cream",
      "Ice cubes"
    ],
    usage: [
      "Perfect for hot summer days",
      "Ideal afternoon energy boost",
      "Great post-workout refreshment",
      "Excellent dessert replacement"
    ],
    benefits: [
      "High caffeine content for alertness",
      "Calcium from fresh milk",
      "Antioxidants from coffee beans",
      "Quick energy boost"
    ],
    brewingInstructions: [
      "Brew double shot of espresso",
      "Allow coffee to cool for 2-3 minutes",
      "Add milk and vanilla extract",
      "Blend with ice until smooth",
      "Top with whipped cream",
      "Serve immediately in chilled glass"
    ]
  },
  black: {
    name: "Black",
    price: "85.41",
    image: "https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440dd4fe024b168d5698340_2.png",
    description: "Pure, bold black coffee made from carefully selected premium beans. Experience the authentic taste of coffee in its most natural form, highlighting the unique flavor profile of our roasted beans.",
    composition: [
      "100% Premium Arabica coffee beans",
      "Medium-dark roast profile",
      "Single origin Ethiopian beans",
      "Natural processing method",
      "No additives or preservatives"
    ],
    usage: [
      "Perfect morning wake-up call",
      "Ideal for coffee purists",
      "Great for intermittent fasting",
      "Perfect pre-workout drink"
    ],
    benefits: [
      "Maximum caffeine content",
      "Rich in antioxidants",
      "Zero calories",
      "Boosts metabolism",
      "Improves mental focus"
    ],
    brewingInstructions: [
      "Use 1:15 coffee to water ratio",
      "Water temperature: 195-205°F",
      "Grind beans just before brewing",
      "Pour water in circular motion",
      "Brew time: 4-6 minutes",
      "Serve immediately while hot"
    ]
  },
  nitro: {
    name: "Nitro",
    price: "85.41",
    image: "https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443cf9b515652bef9924cc2_3.png",
    description: "Cold brew coffee infused with nitrogen gas for a smooth, creamy texture without dairy. Our nitro coffee offers a unique drinking experience with cascading bubbles and velvety mouthfeel.",
    composition: [
      "Cold brew coffee concentrate",
      "Premium Arabica beans",
      "Food-grade nitrogen gas",
      "Filtered water",
      "Extended steeping process",
      "No artificial additives"
    ],
    usage: [
      "Perfect alternative to regular iced coffee",
      "Great for lactose-intolerant individuals",
      "Ideal social media worthy drink",
      "Perfect afternoon refreshment"
    ],
    benefits: [
      "Smooth, less acidic taste",
      "Natural creamy texture",
      "Lower acidity than hot coffee",
      "Sustained energy release",
      "Rich antioxidant content"
    ],
    brewingInstructions: [
      "Steep coarse ground coffee for 12-24 hours",
      "Filter cold brew concentrate",
      "Chill concentrate thoroughly",
      "Infuse with nitrogen under pressure",
      "Serve in chilled glass",
      "Enjoy the cascading effect immediately"
    ]
  },
  white: {
    name: "White",
    price: "85.41",
    image: "https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440de168bd66b45896a727c_6.png",
    description: "A smooth and creamy coffee beverage combining our premium espresso with steamed milk and a touch of sweetness. The perfect balance of coffee strength and milk smoothness for a comforting experience.",
    composition: [
      "Premium espresso blend",
      "Fresh steamed milk",
      "Natural vanilla syrup",
      "Organic white sugar",
      "Microfoam milk texture",
      "Optional: cinnamon powder"
    ],
    usage: [
      "Perfect morning comfort drink",
      "Ideal for coffee beginners",
      "Great with breakfast pastries",
      "Excellent evening relaxation drink"
    ],
    benefits: [
      "Balanced caffeine content",
      "Calcium and protein from milk",
      "Easier on sensitive stomachs",
      "Comforting and warming",
      "Good source of energy"
    ],
    brewingInstructions: [
      "Pull double shot of espresso",
      "Steam milk to 150-160°F",
      "Add vanilla syrup to taste",
      "Create microfoam texture",
      "Pour steamed milk over espresso",
      "Top with light foam and serve"
    ]
  },
  brew: {
    name: "Brew",
    price: "85.41",
    image: "https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440ddcde024b181d7698e58_5.png",
    description: "Our signature traditional brew coffee, carefully crafted using time-honored brewing methods. This classic preparation highlights the natural flavors and aromas of our premium coffee beans.",
    composition: [
      "Premium medium roast coffee beans",
      "Arabica and Robusta blend",
      "Traditional grinding method",
      "Filtered spring water",
      "Optimal extraction time",
      "Natural coffee oils preserved"
    ],
    usage: [
      "Perfect daily coffee routine",
      "Ideal for office environments",
      "Great for sharing with friends",
      "Excellent with meals"
    ],
    benefits: [
      "Balanced caffeine levels",
      "Rich complex flavor profile",
      "Natural antioxidants",
      "Supports alertness",
      "Traditional coffee experience"
    ],
    brewingInstructions: [
      "Use medium grind coffee",
      "Ratio: 1 tablespoon per 6 oz water",
      "Water temperature: 200°F",
      "Brewing time: 5-6 minutes",
      "Stir once during brewing",
      "Serve hot in preheated cup"
    ]
  },
  mocha: {
    name: "Mocha",
    price: "85.41",
    image: "https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440ddc171a6693e48366a07_4.png",
    description: "An indulgent combination of rich espresso and premium chocolate, topped with steamed milk and whipped cream. Our mocha offers the perfect marriage of coffee and chocolate flavors.",
    composition: [
      "Premium espresso shots",
      "Belgian dark chocolate syrup",
      "Fresh steamed milk",
      "Whipped cream topping",
      "Cocoa powder dusting",
      "Natural chocolate extract"
    ],
    usage: [
      "Perfect dessert beverage",
      "Ideal afternoon treat",
      "Great for chocolate lovers",
      "Excellent special occasion drink"
    ],
    benefits: [
      "Moderate caffeine content",
      "Antioxidants from chocolate",
      "Mood-boosting properties",
      "Calcium from milk",
      "Natural energy boost"
    ],
    brewingInstructions: [
      "Pull double shot of espresso",
      "Add chocolate syrup while hot",
      "Steam milk to creamy consistency",
      "Pour steamed milk over mixture",
      "Top with whipped cream",
      "Dust with cocoa powder"
    ]
  }
};

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const { addToCart, showWarning, hideWarning, cartItem } = useCart();
  
  if (!productId || !productData[productId]) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-[1400px] mx-auto px-4 py-16 text-center">
          <h1 className="font-oswald font-bold text-4xl uppercase mb-4">Product Not Found</h1>
          <Link to="/shop" className="inline-block border border-black rounded-md px-8 py-3 font-semibold uppercase hover:bg-black hover:text-background transition-colors">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const product = productData[productId];

  const handleAddToCart = () => {
    if (product) {
      const success = addToCart({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image
      });

      if (success) {
        // Successfully added to cart
      }
    }
  };

  const handleReplaceItem = () => {
    if (product) {
      addToCart({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image
      });
      hideWarning();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md mx-4 border-4 border-amber-800">
            <h3 className="font-oswald font-bold text-2xl uppercase mb-4 text-center">
              Cart Limit Reached
            </h3>
            <p className="text-gray-700 mb-6 text-center">
              You can only have 1 item in your cart for the FREE trial. Would you like to replace
              "<strong>{cartItem?.name}</strong>" with "<strong>{product.name}</strong>"?
            </p>
            <div className="flex gap-4">
              <button
                onClick={hideWarning}
                className="flex-1 border-2 border-gray-400 text-gray-600 px-4 py-3 font-semibold uppercase hover:bg-gray-100 transition-colors rounded-md"
              >
                Keep Current
              </button>
              <button
                onClick={handleReplaceItem}
                className="flex-1 bg-amber-800 hover:bg-amber-900 text-white px-4 py-3 font-semibold uppercase transition-colors rounded-md"
              >
                Replace Item
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1400px] mx-auto px-4 py-16">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link to="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:underline">Shop</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold">{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          {/* Product Image */}
          <div className="text-center">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full max-w-md mx-auto h-auto"
            />
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-amber-100 border-4 border-amber-800 rounded-xl p-6 mb-6">
              <div className="text-center">
                <div className="bg-amber-800 text-white px-4 py-2 rounded-full font-bold text-lg mb-4 inline-block">
                  FREE TRIAL OFFER
                </div>
                <h2 className="font-oswald font-bold text-3xl uppercase text-amber-800 mb-3">
                  Get This Coffee 100% FREE!
                </h2>
                <p className="text-amber-800 font-semibold text-lg">
                  Try a full 250g package of {product.name} coffee absolutely free - no shipping costs, no hidden fees!
                </p>
              </div>
            </div>

            <h1 className="font-oswald font-bold text-6xl uppercase mb-4">{product.name}</h1>
            <div className="text-2xl font-semibold mb-2">Regular Price: $ {product.price} USD</div>
            <div className="text-3xl font-bold text-amber-800 mb-6">Your Price: FREE (Save $ {product.price}!)</div>

            <div className="mb-8">
              <h2 className="font-oswald font-bold text-2xl uppercase mb-4">Description</h2>
              <p className="text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="bg-amber-800 hover:bg-amber-900 text-white px-12 py-4 font-bold uppercase transition-colors rounded-md text-xl"
              >
                CLAIM YOUR FREE 250g PACKAGE
              </button>
              <button className="border-2 border-amber-800 text-amber-800 px-8 py-3 font-semibold uppercase hover:bg-amber-800 hover:text-white transition-colors rounded-md">
                Learn More
              </button>
            </div>

            <div className="bg-amber-100 border-2 border-amber-800 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-lg mb-3">Limited Time Offer Details:</h3>
              <ul className="space-y-2 text-sm">
                <li>• Full 250g package (15-20 cups of coffee)</li>
                <li>• Completely free shipping worldwide</li>
                <li>• No subscriptions or future obligations</li>
                <li>• Premium quality coffee, same as our paying customers</li>
                <li>• Delivered in 3-5 business days</li>
                <li>• Limited to 1 free package per household</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Composition */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-oswald font-bold text-xl uppercase mb-4">Composition</h3>
            <ul className="space-y-2">
              {product.composition.map((item, index) => (
                <li key={index} className="text-sm">{item}</li>
              ))}
            </ul>
          </div>

          {/* Usage */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-oswald font-bold text-xl uppercase mb-4">Usage</h3>
            <ul className="space-y-2">
              {product.usage.map((item, index) => (
                <li key={index} className="text-sm">{item}</li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-oswald font-bold text-xl uppercase mb-4">Benefits</h3>
            <ul className="space-y-2">
              {product.benefits.map((item, index) => (
                <li key={index} className="text-sm">{item}</li>
              ))}
            </ul>
          </div>

          {/* Brewing Instructions */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-oswald font-bold text-xl uppercase mb-4">Brewing Instructions</h3>
            <ol className="space-y-2">
              {product.brewingInstructions.map((step, index) => (
                <li key={index} className="text-sm">
                  <span className="font-semibold">{index + 1}. </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Back to Shop Button */}
        <div className="text-center mt-16">
          <Link 
            to="/" 
            className="inline-block border border-black rounded-md px-12 py-4 font-semibold uppercase hover:bg-black hover:text-background transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
