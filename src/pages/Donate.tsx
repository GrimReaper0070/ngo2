import { useState } from 'react';
import { Heart, Check, Shield, TrendingUp, Users } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';

export default function Donate() {
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');

  const donationTiers = [
    { amount: 25, impact: 'Provides clean water for 1 family for a month' },
    { amount: 50, impact: 'Educates 1 child for a month' },
    { amount: 100, impact: 'Provides medical care for 5 people' },
    { amount: 250, impact: 'Funds vocational training for 2 women' },
    { amount: 500, impact: 'Builds 1 water well for a village' },
    { amount: 1000, impact: 'Supports a complete project for a month' },
  ];

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = customAmount || selectedAmount;
    alert(`Thank you for your ${donationType} donation of $${amount}! Payment integration would be handled here.`);
  };

  return (
    <div className="pt-20">
      <div
        className="relative h-[400px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://images.pexels.com/photos/6646854/pexels-photo-6646854.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      >
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Make a Donation</h1>
          <p className="text-xl max-w-2xl">
            Your generosity transforms lives and creates lasting change in communities worldwide
          </p>
        </div>
      </div>

      <Section background="white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card>
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Donations</h3>
              <p className="text-gray-600">
                Your donation is processed through secure, encrypted channels
              </p>
            </div>
          </Card>

          <Card>
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Maximum Impact</h3>
              <p className="text-gray-600">
                95% of every dollar goes directly to our programs
              </p>
            </div>
          </Card>

          <Card>
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tax Deductible</h3>
              <p className="text-gray-600">
                All donations are tax-deductible as allowed by law
              </p>
            </div>
          </Card>
        </div>
      </Section>

      <Section background="gray">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Donation
            </h2>
            <p className="text-lg text-gray-600">
              Select an amount or enter a custom donation
            </p>
          </div>

          <Card>
            <div className="p-8">
              <div className="flex justify-center gap-4 mb-8">
                <button
                  onClick={() => setDonationType('one-time')}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    donationType === 'one-time'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  One-Time
                </button>
                <button
                  onClick={() => setDonationType('monthly')}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    donationType === 'monthly'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Monthly
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {donationTiers.map((tier) => (
                  <button
                    key={tier.amount}
                    onClick={() => {
                      setSelectedAmount(tier.amount);
                      setCustomAmount('');
                    }}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      selectedAmount === tier.amount && !customAmount
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <div className="text-2xl font-bold text-gray-900 mb-2">
                      ${tier.amount}
                    </div>
                    <div className="text-sm text-gray-600">{tier.impact}</div>
                  </button>
                ))}
              </div>

              <form onSubmit={handleDonate}>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Custom Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-gray-500">$</span>
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-medium text-gray-900">
                      {donationType === 'monthly' ? 'Monthly Donation' : 'One-Time Donation'}
                    </span>
                    <span className="text-3xl font-bold text-blue-600">
                      ${customAmount || selectedAmount}
                    </span>
                  </div>
                  <p className="text-gray-700">
                    {donationType === 'monthly'
                      ? `Your monthly donation of $${customAmount || selectedAmount} will help us sustain our programs and plan for the future.`
                      : `Your donation of $${customAmount || selectedAmount} will make an immediate impact on communities in need.`}
                  </p>
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  <Heart className="h-5 w-5 mr-2" fill="currentColor" />
                  Donate ${customAmount || selectedAmount} {donationType === 'monthly' ? 'Monthly' : 'Now'}
                </Button>

                <p className="text-center text-sm text-gray-600 mt-4">
                  By clicking donate, you agree to our terms and privacy policy
                </p>
              </form>
            </div>
          </Card>
        </div>
      </Section>

      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            Why Your Donation Matters
          </h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Direct Impact</h3>
                <p className="text-gray-700">
                  95% of your donation goes directly to programs, ensuring maximum impact for communities in need.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Transparent Operations</h3>
                <p className="text-gray-700">
                  We provide regular updates and detailed reports showing exactly how your donation is used.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Sustainable Solutions</h3>
                <p className="text-gray-700">
                  Your donation funds long-term solutions that empower communities to sustain themselves.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Global Reach</h3>
                <p className="text-gray-700">
                  Join thousands of donors helping us create change in 15 countries around the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section background="blue">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Other Ways to Give
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Explore additional options for supporting our mission
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Legacy Giving</h3>
                <p className="text-gray-600 mb-4">
                  Include us in your will or estate planning
                </p>
                <button className="text-blue-600 font-medium hover:text-blue-700">
                  Learn More
                </button>
              </div>
            </Card>

            <Card>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Corporate Sponsorship</h3>
                <p className="text-gray-600 mb-4">
                  Partner with us as a corporate sponsor
                </p>
                <button className="text-blue-600 font-medium hover:text-blue-700">
                  Learn More
                </button>
              </div>
            </Card>

            <Card>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">In-Kind Donations</h3>
                <p className="text-gray-600 mb-4">
                  Donate goods or services to our projects
                </p>
                <button className="text-blue-600 font-medium hover:text-blue-700">
                  Learn More
                </button>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
}
