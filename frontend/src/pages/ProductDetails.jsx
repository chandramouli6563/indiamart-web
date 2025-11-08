import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, MessageSquare, Star, CheckCircle, MapPin, Award, TrendingUp, Package } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { products } from '../mockData';
import { useToast } from '../hooks/use-toast';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const product = products.find(p => p.id === parseInt(id));
  
  const [quantity, setQuantity] = useState(product?.minOrder || 1);
  const [showRFQ, setShowRFQ] = useState(false);
  const [rfqData, setRfqData] = useState({
    quantity: product?.minOrder || 1,
    requirements: ''
  });

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.productId === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
        supplier: product.supplier.name
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    toast({
      title: 'Added to cart',
      description: `${quantity} ${product.unit}(s) added to your cart.`,
    });
  };

  const handleSubmitRFQ = (e) => {
    e.preventDefault();
    // Mock RFQ submission
    toast({
      title: 'RFQ Submitted',
      description: 'Your quote request has been sent to the supplier.',
    });
    setShowRFQ(false);
  };

  const relatedProducts = products.filter(p => 
    p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-[#00A699]">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-[#00A699]">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div>
            <Card className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </Card>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <span className="inline-block bg-[#00A699]/10 text-[#00A699] px-3 py-1 rounded-full text-sm font-semibold">
                {product.category}
              </span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold text-[#2E3192]">
                ₹{product.price.toLocaleString()}
              </span>
              <span className="text-xl text-gray-600">/ {product.unit}</span>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700">
                <strong>Minimum Order Quantity:</strong> {product.minOrder} {product.unit}
              </p>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Quantity ({product.unit})
              </label>
              <Input
                type="number"
                min={product.minOrder}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || product.minOrder)}
                className="w-32"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="bg-gradient-to-r from-[#2E3192] to-[#00A699] hover:from-[#00A699] hover:to-[#2E3192] text-white flex-1"
              >
                <ShoppingCart className="mr-2 w-5 h-5" />
                Add to Cart
              </Button>
              <Button
                onClick={() => setShowRFQ(true)}
                size="lg"
                className="bg-[#FF6F00] hover:bg-[#E65100] text-white flex-1"
              >
                <MessageSquare className="mr-2 w-5 h-5" />
                Request Quote
              </Button>
            </div>

            {/* Supplier Info */}
            <Card className="bg-gradient-to-br from-gray-50 to-gray-100">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={product.supplier.logo || 'https://ui-avatars.com/api/?name=' + product.supplier.name}
                    alt={product.supplier.name}
                    className="w-16 h-16 rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-gray-900">{product.supplier.name}</h3>
                      {product.supplier.verified && (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 fill-[#FF6F00] text-[#FF6F00]" />
                      <span className="text-sm font-semibold">{product.supplier.rating}</span>
                      <span className="text-sm text-gray-600">Rating</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{product.supplier.location}</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#00A699]" />
                    <div>
                      <div className="text-xs text-gray-600">Years in Business</div>
                      <div className="font-semibold">{product.supplier.yearsInBusiness}+ Years</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#FF6F00]" />
                    <div>
                      <div className="text-xs text-gray-600">Trust Score</div>
                      <div className="font-semibold">Excellent</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Specifications */}
        <Card className="mb-12">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-700 w-1/2">{key}</span>
                  <span className="text-gray-600 w-1/2">{value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
                  <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#00A699] transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <div className="text-xl font-bold text-[#2E3192]">
                        ₹{relatedProduct.price.toLocaleString()}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RFQ Modal */}
      {showRFQ && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Request for Quotation</h3>
              <form onSubmit={handleSubmitRFQ} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Product
                  </label>
                  <Input value={product.name} disabled />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Quantity ({product.unit})
                  </label>
                  <Input
                    type="number"
                    min={product.minOrder}
                    value={rfqData.quantity}
                    onChange={(e) => setRfqData({ ...rfqData, quantity: parseInt(e.target.value) })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Additional Requirements
                  </label>
                  <Textarea
                    value={rfqData.requirements}
                    onChange={(e) => setRfqData({ ...rfqData, requirements: e.target.value })}
                    placeholder="Describe your specific requirements..."
                    rows={4}
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowRFQ(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-[#FF6F00] hover:bg-[#E65100] text-white"
                  >
                    Submit Request
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetails;