import { useState } from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: 'frappe',
    name: 'Frappe',
    price: '85.41',
    image: 'https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443cf646a788f7a5e1603fc_1.png',
    description: 'A refreshing iced coffee beverage blended with milk and topped with whipped cream.'
  },
  {
    id: 'black',
    name: 'Black',
    price: '85.41',
    image: 'https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440dd4fe024b168d5698340_2.png',
    description: 'Pure, bold black coffee made from carefully selected premium beans.'
  },
  {
    id: 'nitro',
    name: 'Nitro',
    price: '85.41',
    image: 'https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6443cf9b515652bef9924cc2_3.png',
    description: 'Cold brew coffee infused with nitrogen gas for a smooth, creamy texture.'
  },
  {
    id: 'white',
    name: 'White',
    price: '85.41',
    image: 'https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440de168bd66b45896a727c_6.png',
    description: 'A smooth and creamy coffee beverage combining premium espresso with steamed milk.'
  },
  {
    id: 'brew',
    name: 'Brew',
    price: '85.41',
    image: 'https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440ddcde024b181d7698e58_5.png',
    description: 'Our signature traditional brew coffee, carefully crafted using time-honored methods.'
  },
  {
    id: 'mocha',
    name: 'Mocha',
    price: '85.41',
    image: 'https://cdn.prod.website-files.com/643cd7a284ea6a516516b964/6440ddc171a6693e48366a07_4.png',
    description: 'An indulgent combination of rich espresso and premium chocolate.'
  }
];

export default function Shop() {
  const { addToCart, showWarning, hideWarning, cartItem } = useCart();
  const [pendingProduct, setPendingProduct] = useState<any>(null);

  const handleAddToCart = (product: any) => {
    const success = addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });

    if (!success) {
      setPendingProduct(product);
    }
  };

  const handleReplaceItem = () => {
    if (pendingProduct) {
      addToCart({
        id: pendingProduct.id,
        name: pendingProduct.name,
        price: pendingProduct.price,
        image: pendingProduct.image
      });
      hideWarning();
      setPendingProduct(null);
    }
  };

  const handleKeepCurrent = () => {
    hideWarning();
    setPendingProduct(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-black text-background py-20">
        <div className="max-w-[1400px] mx-auto px-4 text-center">
          <h1 className="font-oswald font-bold text-7xl uppercase mb-6">
            Coffee Shop
          </h1>
          <p className="text-xl mb-8">
            Discover our complete collection of premium coffee blends
          </p>
          <div className="bg-amber-100 border-2 border-amber-800 rounded-xl p-6 inline-block">
            <p className="text-amber-800 font-bold text-lg">
              FREE TRIAL: Get your first 250g package completely FREE!
            </p>
          </div>
        </div>
      </section>

      {/* Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md mx-4 border-4 border-amber-800">
            <h3 className="font-oswald font-bold text-2xl uppercase mb-4 text-center">
              Cart Limit Reached
            </h3>
            <p className="text-gray-700 mb-6 text-center">
              You can only have 1 item in your cart for the FREE trial. Would you like to replace
              "<strong>{cartItem?.name}</strong>" with "<strong>{pendingProduct?.name}</strong>"?
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleKeepCurrent}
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

      {/* Products Grid */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="relative mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-contain"
                  />
                  <div className="absolute top-4 right-4 bg-amber-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                    FREE TRIAL
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="font-oswald font-bold text-4xl uppercase mb-3">{product.name}</h3>
                  <div className="text-lg line-through text-gray-500 mb-1">$ {product.price} USD</div>
                  <div className="text-2xl font-bold text-amber-800 mb-4">FREE (250g Package)</div>
                  <p className="text-gray-600 text-sm mb-6">{product.description}</p>
                  
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-amber-800 hover:bg-amber-900 text-white px-6 py-3 font-bold uppercase transition-colors rounded-md"
                    >
                      Add to Cart
                    </button>
                    <Link
                      to={`/product/${product.id}`}
                      className="w-full border-2 border-amber-800 text-amber-800 px-6 py-3 font-semibold uppercase hover:bg-amber-800 hover:text-white transition-colors rounded-md text-center block"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-oswald font-bold text-5xl uppercase mb-6">Why Choose Our Coffee?</h2>
            <p className="text-xl text-gray-700">Premium quality, sustainable sourcing, perfect roasting</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="bg-amber-800 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                1
              </div>
              <h3 className="font-oswald font-bold text-2xl uppercase mb-4">Premium Quality</h3>
              <p className="text-gray-700">
                Only the finest Arabica beans, carefully selected from the best coffee regions worldwide.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-800 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                2
              </div>
              <h3 className="font-oswald font-bold text-2xl uppercase mb-4">Perfect Roasting</h3>
              <p className="text-gray-700">
                Master roasters ensure optimal flavor development for each unique blend and profile.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-800 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                3
              </div>
              <h3 className="font-oswald font-bold text-2xl uppercase mb-4">Free Trial</h3>
              <p className="text-gray-700">
                Try any of our premium blends completely free. No risk, no commitment, just great coffee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-background py-16">
        <div className="max-w-[1400px] mx-auto px-4 text-center">
          <Link to="/" className="inline-block mb-6">
            <img
              src="https://cdn.prod.website-files.com/643cd69e8bc0bcf1b4af13d5/646b51cfa94bf985becf7a2c_footer_Coffe_logo%20(1).svg"
              alt="Footer Logo"
              className="w-48 mx-auto"
            />
          </Link>
          <p className="text-lg">
            Hot, Cold, Sweet or straight up, we've got the brew for you.
          </p>
        </div>
      </footer>
    </div>
  );
}
