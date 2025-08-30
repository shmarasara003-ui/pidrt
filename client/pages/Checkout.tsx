import { useState } from 'react';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cartItem, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Netherlands',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Process order
    alert('Order placed successfully! You will receive your FREE coffee package within 3-5 business days.');
    removeFromCart();
    navigate('/');
  };

  if (!cartItem) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-[800px] mx-auto px-4 py-16 text-center">
          <h1 className="font-oswald font-bold text-4xl uppercase mb-6">Your Cart is Empty</h1>
          <p className="text-lg mb-8">Add a coffee to your cart to proceed with checkout.</p>
          <Link
            to="/shop"
            className="inline-block bg-amber-800 hover:bg-amber-900 text-white px-8 py-3 font-bold uppercase transition-colors rounded-md"
          >
            Go to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-[1200px] mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="font-oswald font-bold text-5xl uppercase mb-4">Checkout</h1>
          <p className="text-lg text-gray-700">Complete your FREE coffee order</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Order Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Information */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h2 className="font-oswald font-bold text-2xl uppercase mb-6 border-b border-gray-200 pb-3">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                      placeholder="+31 6 1234 5678"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h2 className="font-oswald font-bold text-2xl uppercase mb-6 border-b border-gray-200 pb-3">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Street Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                      placeholder="123 Coffee Street"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                        placeholder="Amsterdam"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Postal Code</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                        placeholder="1012 AB"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Country</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                    >
                      <option value="Netherlands">Netherlands</option>
                      <option value="Germany">Germany</option>
                      <option value="Belgium">Belgium</option>
                      <option value="France">France</option>
                      <option value="Other EU">Other EU Country</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h2 className="font-oswald font-bold text-2xl uppercase mb-6 border-b border-gray-200 pb-3">
                  Payment Information
                </h2>
                <div className="bg-amber-100 border border-amber-800 rounded-lg p-4 mb-6">
                  <p className="text-amber-800 font-semibold text-sm">
                    Credit card required for verification only. You will NOT be charged for this FREE trial.
                  </p>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-amber-800"
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 font-bold text-xl uppercase transition-colors rounded-md"
              >
                Complete FREE Order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-8">
              <h2 className="font-oswald font-bold text-2xl uppercase mb-6 border-b border-gray-200 pb-3">
                Order Summary
              </h2>
              
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={cartItem.image}
                  alt={cartItem.name}
                  className="w-20 h-20 object-contain"
                />
                <div className="flex-1">
                  <h3 className="font-oswald font-bold text-xl uppercase">{cartItem.name}</h3>
                  <p className="text-gray-600">250g Package</p>
                  <p className="text-amber-800 font-bold">FREE Trial</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Product Value:</span>
                  <span className="line-through text-gray-500">$ {cartItem.price}</span>
                </div>
                <div className="flex justify-between">
                  <span>Free Trial Discount:</span>
                  <span className="text-amber-800 font-bold">-$ {cartItem.price}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span className="text-amber-800 font-bold">FREE</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total:</span>
                    <span className="text-amber-800">FREE</span>
                  </div>
                </div>
              </div>

              <div className="bg-stone-50 p-4 rounded-lg">
                <h4 className="font-bold mb-2">Free Trial Benefits:</h4>
                <ul className="text-sm space-y-1 text-gray-700">
                  <li>• Full 250g premium coffee package</li>
                  <li>• Free worldwide shipping</li>
                  <li>• No future obligations</li>
                  <li>• Same quality as paid customers</li>
                  <li>• Delivered in 3-5 business days</li>
                </ul>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <Link
                  to="/shop"
                  className="w-full border-2 border-gray-400 text-gray-600 px-4 py-3 font-semibold uppercase hover:bg-gray-100 transition-colors rounded-md text-center block"
                >
                  Back to Shop
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
