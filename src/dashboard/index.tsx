import React, { useState, useEffect } from 'react';
import { BarChart3, Users, Activity, DollarSign, TrendingUp, Search, Bell, Settings, LogOut, Menu, X, Download, RefreshCw, Eye, CheckCircle, XCircle, Clock, Mail, Lock } from 'lucide-react';

const API_BASE = 'http://localhost:3000/api/admin';

const SuiverAdmin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (loginEmail === 'admin@suiver.com' && loginPassword === 'admin123') {
      localStorage.setItem('adminToken', 'demo-token-12345');
      setIsLoggedIn(true);
      return;
    }

    try {
      const res = await fetch(`${API_BASE.replace('/admin', '/auth/admin/login')}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });

      if (!res.ok) throw new Error('Invalid credentials');

      const data = await res.json();
      localStorage.setItem('adminToken', data.token);
      setIsLoggedIn(true);
    } catch (err) {
      setLoginError('Invalid email or password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsLoggedIn(false);
    setLoginEmail('');
    setLoginPassword('');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <BarChart3 size={32} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Suiver Admin</h1>
            <p className="text-gray-500 mt-2">Sign in to access the dashboard</p>
          </div>

          {loginError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {loginError}
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg mb-6 text-sm">
            <strong>Demo credentials:</strong><br />
            Email: admin@suiver.com<br />
            Password: admin123
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="admin@suiver.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 font-semibold transition shadow-lg"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <AdminDashboard onLogout={handleLogout} />;
};

const AdminDashboard = ({ onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState('7days');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (activeTab === 'dashboard') fetchStats();
  }, [activeTab, dateFilter]);

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
  }, [activeTab, searchQuery]);

  useEffect(() => {
    if (activeTab === 'transactions') fetchTransactions();
  }, [activeTab, dateFilter]);

  useEffect(() => {
    if (activeTab === 'payouts') fetchPayouts();
  }, [activeTab]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchStats = async () => {
    setLoading(true);
    setStats({
      totalUsers: 12459,
      totalTransactions: 8234,
      totalRevenue: 524890,
      activeWallets: 9821,
      userGrowth: 12.5,
      txGrowth: 8.3,
      revenueGrowth: 15.2,
      walletGrowth: 6.1,
      chartData: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        transactions: [120, 190, 300, 250, 420, 380, 450],
        revenue: [12000, 19000, 30000, 25000, 42000, 38000, 45000]
      }
    });
    setLoading(false);
  };

  const fetchUsers = async () => {
    setLoading(true);
    setUsers([
      { id: 1, name: 'John Doe', email: 'john@example.com', kycStatus: 'Verified', walletBalance: 1250.50, lastActive: '2 hours ago' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', kycStatus: 'Pending', walletBalance: 890.25, lastActive: '1 day ago' },
      { id: 3, name: 'Mike Johnson', email: 'mike@example.com', kycStatus: 'Verified', walletBalance: 3420.75, lastActive: '5 hours ago' },
      { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', kycStatus: 'Rejected', walletBalance: 0, lastActive: '3 days ago' },
      { id: 5, name: 'David Brown', email: 'david@example.com', kycStatus: 'Verified', walletBalance: 5670.00, lastActive: '1 hour ago' }
    ]);
    setLoading(false);
  };

  const fetchTransactions = async () => {
    setLoading(true);
    setTransactions([
      { id: 'TX001', user: 'John Doe', type: 'Deposit', amount: 5000, status: 'Completed', date: '2025-10-02 14:30' },
      { id: 'TX002', user: 'Jane Smith', type: 'Swap', amount: 2500, status: 'Completed', date: '2025-10-02 13:15' },
      { id: 'TX003', user: 'Mike Johnson', type: 'Withdrawal', amount: 10000, status: 'Pending', date: '2025-10-02 12:45' },
      { id: 'TX004', user: 'Sarah Williams', type: 'Deposit', amount: 7500, status: 'Failed', date: '2025-10-01 18:20' },
      { id: 'TX005', user: 'David Brown', type: 'Swap', amount: 3200, status: 'Completed', date: '2025-10-01 16:10' }
    ]);
    setLoading(false);
  };

  const fetchPayouts = async () => {
    setLoading(true);
    setPayouts([
      { id: 'PO001', user: 'John Doe', amount: 5000, method: 'Bank Transfer', status: 'Pending', date: '2025-10-02 10:00' },
      { id: 'PO002', user: 'Mike Johnson', amount: 12000, method: 'PayPal', status: 'Pending', date: '2025-10-02 09:30' },
      { id: 'PO003', user: 'David Brown', amount: 8000, method: 'Crypto', status: 'Completed', date: '2025-10-01 15:45' }
    ]);
    setLoading(false);
  };

  const handlePayoutAction = async (id, action) => {
    setPayouts(prev => prev.map(p => 
      p.id === id ? { ...p, status: action === 'approve' ? 'Completed' : 'Rejected' } : p
    ));
    showNotification(`Payout ${action}d successfully`, 'success');
  };

  const exportToCSV = (data, filename) => {
    if (!data.length) return;
    const csv = [
      Object.keys(data[0]).join(','),
      ...data.map(row => Object.values(row).join(','))
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showNotification('CSV exported successfully', 'success');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white transform transition-all duration-300`}>
          {notification.message}
        </div>
      )}

      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-indigo-600 to-indigo-800 text-white transition-all duration-300 flex flex-col shadow-xl`}>
        <div className="p-6 flex items-center justify-between border-b border-indigo-500">
          {sidebarOpen && <h1 className="text-2xl font-bold">Suiver Admin</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-indigo-700 rounded-lg transition">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem icon={<BarChart3 />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} collapsed={!sidebarOpen} />
          <NavItem icon={<Users />} label="Users" active={activeTab === 'users'} onClick={() => setActiveTab('users')} collapsed={!sidebarOpen} badge={users.length} />
          <NavItem icon={<Activity />} label="Transactions" active={activeTab === 'transactions'} onClick={() => setActiveTab('transactions')} collapsed={!sidebarOpen} />
          <NavItem icon={<DollarSign />} label="Payouts" active={activeTab === 'payouts'} onClick={() => setActiveTab('payouts')} collapsed={!sidebarOpen} badge={payouts.filter(p => p.status === 'Pending').length} />
          <NavItem icon={<Settings />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} collapsed={!sidebarOpen} />
        </nav>

        <div className="p-4 border-t border-indigo-500">
          <button onClick={onLogout} className="flex items-center gap-3 w-full p-3 hover:bg-indigo-700 rounded-lg transition">
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search users, transactions..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg relative transition">
              <Bell size={20} />
              {payouts.filter(p => p.status === 'Pending').length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-lg">
                A
              </div>
              <div className="hidden md:block">
                <p className="font-medium text-gray-800">Admin User</p>
                <p className="text-sm text-gray-500">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {activeTab === 'dashboard' && <DashboardView stats={stats} loading={loading} dateFilter={dateFilter} setDateFilter={setDateFilter} onRefresh={fetchStats} />}
          {activeTab === 'users' && <UsersView users={users} loading={loading} onExport={() => exportToCSV(users, 'users')} />}
          {activeTab === 'transactions' && <TransactionsView transactions={transactions} loading={loading} dateFilter={dateFilter} setDateFilter={setDateFilter} onExport={() => exportToCSV(transactions, 'transactions')} />}
          {activeTab === 'payouts' && <PayoutsView payouts={payouts} loading={loading} onAction={handlePayoutAction} />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick, collapsed, badge }) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-between w-full p-3 rounded-lg transition ${
      active ? 'bg-indigo-700 shadow-lg' : 'hover:bg-indigo-700/50'
    }`}
  >
    <div className="flex items-center gap-3">
      {icon}
      {!collapsed && <span className="font-medium">{label}</span>}
    </div>
    {!collapsed && badge > 0 && (
      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
        {badge}
      </span>
    )}
  </button>
);

const DashboardView = ({ stats, loading, dateFilter, setDateFilter, onRefresh }) => {
  if (loading) return <LoadingSpinner />;
  if (!stats) return <div className="text-center py-20 text-gray-500">No data available</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
          <p className="text-gray-500 mt-1">Monitor your platform performance</p>
        </div>
        <div className="flex gap-3">
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
          </select>
          <button onClick={onRefresh} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg">
            <RefreshCw size={16} />
            <span className="hidden md:inline">Refresh</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={stats.totalUsers.toLocaleString()} change={`+${stats.userGrowth}%`} icon={<Users />} color="bg-gradient-to-br from-blue-500 to-blue-600" />
        <StatCard title="Total Transactions" value={stats.totalTransactions.toLocaleString()} change={`+${stats.txGrowth}%`} icon={<Activity />} color="bg-gradient-to-br from-green-500 to-green-600" />
        <StatCard title="Total Revenue" value={`₦${stats.totalRevenue.toLocaleString()}`} change={`+${stats.revenueGrowth}%`} icon={<DollarSign />} color="bg-gradient-to-br from-purple-500 to-purple-600" />
        <StatCard title="Active Wallets" value={stats.activeWallets.toLocaleString()} change={`+${stats.walletGrowth}%`} icon={<TrendingUp />} color="bg-gradient-to-br from-orange-500 to-orange-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Transaction Volume" data={stats.chartData.transactions} labels={stats.chartData.labels} color="indigo" />
        <ChartCard title="Revenue Trends" data={stats.chartData.revenue} labels={stats.chartData.labels} color="green" />
      </div>
    </div>
  );
};

const StatCard = ({ title, value, change, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
    <div className="flex items-center justify-between mb-4">
      <div className={`${color} p-3 rounded-lg text-white shadow-lg`}>{icon}</div>
      <span className={`text-sm font-bold px-2 py-1 rounded-full ${
        parseFloat(change) >= 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
      }`}>
        {change}
      </span>
    </div>
    <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
  </div>
);

const ChartCard = ({ title, data, labels, color }) => {
  const maxVal = Math.max(...data, 1);
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-semibold mb-6 text-gray-800">{title}</h3>
      <div className="h-64 flex items-end justify-between gap-2">
        {data.map((val, i) => {
          const height = (val / maxVal) * 100;
          return (
            <div key={i} className="flex-1 flex flex-col items-center group">
              <div className="relative w-full flex items-end" style={{ height: '100%' }}>
                <div
                  className={`w-full rounded-t-lg transition-all duration-500 cursor-pointer ${
                    color === 'indigo' ? 'bg-indigo-500 hover:bg-indigo-600' : 'bg-green-500 hover:bg-green-600'
                  }`}
                  style={{ height: `${height}%`, minHeight: '4px' }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    {val.toLocaleString()}
                  </div>
                </div>
              </div>
              <span className="text-xs mt-3 text-gray-600 font-medium">{labels[i]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const UsersView = ({ users, loading, onExport }) => {
  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Users Management</h2>
          <p className="text-gray-500 mt-1">{users.length} total users</p>
        </div>
        <button onClick={onExport} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">KYC Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Wallet Balance</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Last Active</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={user.kycStatus} />
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">₦{user.walletBalance.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.lastActive}</td>
                  <td className="px-6 py-4">
                    <button className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-medium text-sm transition">
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const TransactionsView = ({ transactions, loading, dateFilter, setDateFilter, onExport }) => {
  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Transactions</h2>
          <p className="text-gray-500 mt-1">{transactions.length} transactions</p>
        </div>
        <div className="flex gap-3">
          <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg outline-none bg-white">
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
          </select>
          <button onClick={onExport} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Transaction ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">User</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-mono text-sm text-indigo-600 font-semibold">{tx.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{tx.user}</td>
                  <td className="px-6 py-4">
                    <TypeBadge type={tx.type} />
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">₦{tx.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={tx.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tx.date}</td>
                               </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};


const PayoutsView = ({ payouts, loading, onAction }) => {
  if (loading) return <LoadingSpinner />;

  const pendingCount = payouts.filter(p => p.status === 'Pending').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Payout Requests</h2>
          <p className="text-gray-500 mt-1">{pendingCount} pending approval</p>
        </div>
        {pendingCount > 0 && (
          <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg font-semibold">
            <Clock size={20} />
            {pendingCount} Pending
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Payout ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">User</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Method</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {payouts.map((payout) => (
                <tr key={payout.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-mono text-sm text-indigo-600 font-semibold">{payout.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{payout.user}</td>
                  <td className="px-6 py-4 font-bold text-gray-900">₦{payout.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payout.method}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={payout.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payout.date}</td>
                  <td className="px-6 py-4">
                    {payout.status === 'Pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => onAction(payout.id, 'approve')}
                          className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition shadow"
                        >
                          <CheckCircle size={14} />
                          Approve
                        </button>
                        <button
                          onClick={() => onAction(payout.id, 'reject')}
                          className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition shadow"
                        >
                          <XCircle size={14} />
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SettingsView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-3xl font-bold text-gray-800">Settings</h2>
      <p className="text-gray-500 mt-1">Configure your admin dashboard</p>
    </div>
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-semibold mb-6 text-gray-800">Platform Configuration</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Fee (%)</label>
          <input type="number" defaultValue="2.5" className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Withdrawal (₦)</label>
          <input type="number" defaultValue="1000" className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">KYC Provider</label>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Sumsub</option>
            <option>Onfido</option>
            <option>Jumio</option>
          </select>
        </div>
        <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg font-semibold">
          Save Changes
        </button>
      </div>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    'Verified': 'bg-green-100 text-green-800',
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Processing': 'bg-blue-100 text-blue-800',
    'Completed': 'bg-green-100 text-green-800',
    'Failed': 'bg-red-100 text-red-800',
    'Rejected': 'bg-red-100 text-red-800',
    'NOT_SUBMITTED': 'bg-gray-100 text-gray-800',
    'Cancelled': 'bg-gray-100 text-gray-800'
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
};

const TypeBadge = ({ type }) => {
  const styles = {
    'Deposit': 'bg-blue-100 text-blue-800',
    'Swap': 'bg-purple-100 text-purple-800',
    'Withdrawal': 'bg-orange-100 text-orange-800',
    'Transfer': 'bg-indigo-100 text-indigo-800',
    'Receive': 'bg-green-100 text-green-800',
    'Bill Payment': 'bg-pink-100 text-pink-800',
    'Request': 'bg-cyan-100 text-cyan-800',
    'Payment Link': 'bg-teal-100 text-teal-800'
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${styles[type] || 'bg-gray-100 text-gray-800'}`}>
      {type}
    </span>
  );
};

const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-20">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
  </div>
);

export default SuiverAdmin;