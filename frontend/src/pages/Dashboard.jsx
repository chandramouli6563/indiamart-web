import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ShoppingCart, MessageSquare, TrendingUp, User, Settings, LogOut, Plus, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { orders, rfqRequests } from '../mockData';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('buyer');

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      navigate('/signin');
      return;
    }
    const type = localStorage.getItem('userType') || 'buyer';
    setUserType(type);
  }, [navigate]);

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: Package, color: 'bg-blue-500' },
    { label: 'Active RFQs', value: rfqRequests.filter(r => r.status === 'Pending').length, icon: MessageSquare, color: 'bg-green-500' },
    { label: 'Total Spent', value: '₹15L', icon: TrendingUp, color: 'bg-orange-500' },
    { label: 'Suppliers', value: '12', icon: User, color: 'bg-purple-500' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {userType === 'buyer' ? 'Buyer Dashboard' : 'Seller Dashboard'}
          </h1>
          <p className="text-gray-600">Welcome back! Here's an overview of your account.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} w-14 h-14 rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="bg-white p-1 border">
            <TabsTrigger value="orders" className="data-[state=active]:bg-[#00A699] data-[state=active]:text-white">
              <Package className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="rfq" className="data-[state=active]:bg-[#00A699] data-[state=active]:text-white">
              <MessageSquare className="w-4 h-4 mr-2" />
              RFQs
            </TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-[#00A699] data-[state=active]:text-white">
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Recent Orders</h2>
              <Button className="bg-[#00A699] hover:bg-[#2E3192]">
                <Plus className="w-4 h-4 mr-2" />
                New Order
              </Button>
            </div>

            {orders.map((order) => (
              <Card key={order.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1 min-w-[200px]">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{order.id}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-1">{order.product}</p>
                      <p className="text-sm text-gray-500">Quantity: {order.quantity}</p>
                      <p className="text-sm text-gray-500">Supplier: {order.supplier}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#2E3192] mb-2">₹{order.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-500 mb-3">{new Date(order.date).toLocaleDateString()}</p>
                      <Button size="sm" variant="outline" className="border-[#00A699] text-[#00A699] hover:bg-[#00A699] hover:text-white">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* RFQ Tab */}
          <TabsContent value="rfq" className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Quote Requests</h2>
              <Button className="bg-[#FF6F00] hover:bg-[#E65100]">
                <Plus className="w-4 h-4 mr-2" />
                New RFQ
              </Button>
            </div>

            {rfqRequests.map((rfq) => (
              <Card key={rfq.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{rfq.id}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          rfq.status === 'Received' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {rfq.status}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-1">{rfq.product}</p>
                      <p className="text-sm text-gray-500">Quantity: {rfq.quantity}</p>
                      <p className="text-sm text-gray-500">Date: {new Date(rfq.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-[#00A699] mb-3">
                        {rfq.quotesReceived} Quotes Received
                      </p>
                      <Button size="sm" className="bg-[#FF6F00] hover:bg-[#E65100]">
                        View Quotes
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Settings</h2>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 pb-6 border-b">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#2E3192] to-[#00A699] rounded-full flex items-center justify-center text-white text-3xl font-bold">
                      U
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">User Name</h3>
                      <p className="text-gray-600">user@company.com</p>
                      <p className="text-sm text-gray-500 mt-1">Member since: January 2024</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Company Type</label>
                      <p className="text-gray-900">{userType === 'buyer' ? 'Buyer' : 'Seller'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                      <p className="text-gray-900">+91 1234567890</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
                      <p className="text-gray-900">Your Company Pvt Ltd</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                      <p className="text-gray-900">Mumbai, Maharashtra</p>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6 border-t">
                    <Button className="bg-[#00A699] hover:bg-[#2E3192]">
                      <Settings className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-50">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;