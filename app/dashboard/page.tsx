"use client";
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { auth, database } from '@/lib/firebaseconfig';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { ref, onValue } from 'firebase/database';
import { useRouter } from 'next/navigation';
import { Banknote, Shield, Users, CreditCard, Phone } from 'lucide-react';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('home');
  const [accounts, setAccounts] = useState({
    checking: '$0.00',
    savings: '$0.00',
    credit: '$0.00',
  });
  const router = useRouter();

  // Check authentication state and fetch account data
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // Fetch account balances from Firebase
        const accountsRef = ref(database, `users/${user.uid}/accounts`);
        onValue(accountsRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setAccounts({
              checking: `$${data.checking || '0.00'}`,
              savings: `$${data.savings || '0.00'}`,
              credit: `$${data.credit || '0.00'}`,
            });
          }
        });
      } else {
        // Redirect to login if not authenticated
        router.push('/');
      }
    });

    // Cleanup listeners on unmount
    return () => unsubscribe();
  }, [router]);

  const navItems = [
    { name: 'Payments', href: '/payments' },
    { name: 'Bills', href: '/bills' },
    { name: 'Transactions', href: '/transactions' },
    { name: 'Support', href: '/support' },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error.message);
    }
  };

  return (
    <>
      <Head>
        <title>BankEase - Your Secure Banking Hub</title>
        <meta name="description" content="Welcome to BankEase, your secure and modern banking platform" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="bg-gradient-to-br from-black to-purple-900">
        {/* Navbar */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-black/50 backdrop-blur-lg border-b border-purple-500/50 fixed w-full z-10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <div className="flex-shrink-0 flex items-center">
                  <span className="text-2xl font-bold text-purple-400">BankEase</span>
                </div>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`${
                        activeTab === item.name.toLowerCase()
                          ? 'border-purple-500 text-white'
                          : 'border-transparent text-gray-300 hover:border-purple-300 hover:text-white'
                      } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-300`}
                      onClick={() => setActiveTab(item.name.toLowerCase())}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:items-center">
                <motion.button
                  onClick={handleLogout}
                  whileHover={{ scale: 1.05, backgroundColor: "#9333ea" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors duration-300"
                >
                  Log Out
                </motion.button>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center pt-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center px-4"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
              Welcome to <span className="text-purple-400">BankEase</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Manage your finances with ease and security. Explore our powerful tools to take control of your money today.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#9333ea" }}
              whileTap={{ scale: 0.95 }}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-purple-700 transition-colors duration-300"
            >
              Get Started
            </motion.button>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Why Choose BankEase?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Banknote, title: 'Seamless Payments', desc: 'Send and receive money instantly with our secure payment system.' },
                { icon: CreditCard, title: 'Manage Accounts', desc: 'Track your checking, savings, and credit accounts in one place.' },
                { icon: Shield, title: 'Top Security', desc: 'Your data is protected with state-of-the-art encryption.' },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-black/50 backdrop-blur-lg border border-purple-500/50 rounded-lg p-6 text-center"
                >
                  <feature.icon className="text-purple-400 mx-auto mb-4" size={40} />
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-300">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Account Summary Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-900/30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Your Accounts at a Glance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { type: 'Checking Account', amount: accounts.checking },
                { type: 'Savings Account', amount: accounts.savings },
                { type: 'Credit Card Balance', amount: accounts.credit },
              ].map((account, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-gray-900/80 p-6 rounded-lg border border-purple-600/50"
                >
                  <p className="text-sm text-gray-300">{account.type}</p>
                  <p className="text-2xl font-bold text-purple-400">{account.amount}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Security Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center"
          >
            <div className="md:w-1/2 mb-8 md:mb-0">
              <Shield className="text-purple-400 mx-auto md:mx-0 mb-4" size={60} />
              <h2 className="text-3xl font-bold text-white mb-4">Uncompromising Security</h2>
              <p className="text-gray-300 max-w-md">
                Your financial data is protected with advanced encryption and multi-factor authentication, ensuring your peace of mind.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="md:w-1/2"
            >
              <div className="bg-black/50 backdrop-blur-lg border border-purple-500/50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Security Features</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>🔒 End-to-end encryption</li>
                  <li>🛡️ Two-factor authentication</li>
                  <li>📡 Real-time fraud monitoring</li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Contact/Support Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-900/30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">We're Here to Help</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-black/50 backdrop-blur-lg border border-purple-500/50 rounded-lg p-6"
              >
                <Phone className="text-purple-400 mb-4" size={40} />
                <h3 className="text-xl font-semibold text-white mb-2">Customer Support</h3>
                <p className="text-gray-300">Reach out to our 24/7 support team via phone or email.</p>
                <p className="text-purple-400 mt-2">support@bankease.com</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-black/50 backdrop-blur-lg border border-purple-500/50 rounded-lg p-6"
              >
                <Users className="text-purple-400 mb-4" size={40} />
                <h3 className="text-xl font-semibold text-white mb-2">Community Help</h3>
                <p className="text-gray-300">Join our community forums for tips and assistance from other users.</p>
                <p className="text-purple-400 mt-2">community.bankease.com</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="bg-black/50 backdrop-blur-lg border-t border-purple-500/50">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-300 text-sm">
              &copy; 2025 BankEase. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}