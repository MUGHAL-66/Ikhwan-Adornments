import React, { useState } from 'react';
import { LayoutDashboard, Package, ShoppingCart, Users, FileText, Settings, Plus } from 'lucide-react';

export const AdminPages: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Total Orders', value: '1,234', icon: ShoppingCart, color: 'bg-blue-500' },
    { label: 'Total Products', value: '156', icon: Package, color: 'bg-green-500' },
    { label: 'Total Customers', value: '892', icon: Users, color: 'bg-purple-500' },
    { label: 'Revenue', value: 'PKR 2.4M', icon: LayoutDashboard, color: 'bg-[#B76E79]' },
  ];

  const recentOrders = [
    { id: '#12345', customer: 'Ayesha Rahman', total: 12500, status: 'Completed' },
    { id: '#12346', customer: 'Sana Malik', total: 8900, status: 'Processing' },
    { id: '#12347', customer: 'Zara Ahmed', total: 15200, status: 'Pending' },
  ];

  return (
    <div className="bg-[#FBF9F6] min-h-screen">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-[#003F3E] text-[#E8D8D5] min-h-screen p-6">
          <div className="mb-8">
            <h2 className="text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ikhwan Admin
            </h2>
            <p className="text-xs text-[#B76E79]">Dashboard</p>
          </div>
          <nav className="space-y-2">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
              { id: 'products', icon: Package, label: 'Products' },
              { id: 'orders', icon: ShoppingCart, label: 'Orders' },
              { id: 'customers', icon: Users, label: 'Customers' },
              { id: 'blogs', icon: FileText, label: 'Blogs' },
              { id: 'settings', icon: Settings, label: 'Settings' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id ? 'bg-[#B76E79]' : 'hover:bg-[#005E5B]'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {activeTab === 'dashboard' && (
            <div>
              <h1 className="text-3xl mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                Dashboard Overview
              </h1>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 border border-[#E3C8C5]">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`${stat.color} text-white p-3 rounded-lg`}>
                        <stat.icon size={24} />
                      </div>
                    </div>
                    <h3 className="text-2xl mb-1">{stat.value}</h3>
                    <p className="text-[#555555] text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-lg p-6 border border-[#E3C8C5]">
                <h2 className="mb-4">Recent Orders</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#E3C8C5]">
                        <th className="text-left py-3 px-4">Order ID</th>
                        <th className="text-left py-3 px-4">Customer</th>
                        <th className="text-left py-3 px-4">Total</th>
                        <th className="text-left py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-[#E3C8C5]">
                          <td className="py-3 px-4">{order.id}</td>
                          <td className="py-3 px-4">{order.customer}</td>
                          <td className="py-3 px-4">PKR {order.total.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs ${
                                order.status === 'Completed'
                                  ? 'bg-green-100 text-green-700'
                                  : order.status === 'Processing'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Products
                </h1>
                <button className="flex items-center space-x-2 px-6 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors">
                  <Plus size={20} />
                  <span>Add Product</span>
                </button>
              </div>
              <div className="bg-white rounded-lg p-6 border border-[#E3C8C5]">
                <p className="text-[#555555]">Product management interface would be displayed here.</p>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h1 className="text-3xl mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                Orders
              </h1>
              <div className="bg-white rounded-lg p-6 border border-[#E3C8C5]">
                <p className="text-[#555555]">Order management interface would be displayed here.</p>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div>
              <h1 className="text-3xl mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                Customers
              </h1>
              <div className="bg-white rounded-lg p-6 border border-[#E3C8C5]">
                <p className="text-[#555555]">Customer management interface would be displayed here.</p>
              </div>
            </div>
          )}

          {activeTab === 'blogs' && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Blog Posts
                </h1>
                <button className="flex items-center space-x-2 px-6 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors">
                  <Plus size={20} />
                  <span>New Post</span>
                </button>
              </div>
              <div className="bg-white rounded-lg p-6 border border-[#E3C8C5]">
                <p className="text-[#555555]">Blog management interface would be displayed here.</p>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h1 className="text-3xl mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                Settings
              </h1>
              <div className="bg-white rounded-lg p-6 border border-[#E3C8C5]">
                <p className="text-[#555555]">Settings interface would be displayed here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
