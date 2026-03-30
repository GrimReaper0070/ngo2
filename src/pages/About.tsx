import { useEffect, useState } from 'react';
import { Target, Eye, Award, Users } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';
import { supabase } from '../lib/supabase';

interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  image_url: string | null;
}

export default function About() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const fetchTeamMembers = async () => {
    const { data } = await supabase
      .from('team_members')
      .select('*')
      .order('order_index', { ascending: true });

    if (data) setTeamMembers(data);
  };

  return (
    <div className="pt-20">
      <div
        className="relative h-[400px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      >
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl max-w-2xl">
            Learn about our mission, vision, and the dedicated team behind Global Hope Initiative
          </p>
        </div>
      </div>

      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="space-y-4 text-lg text-gray-700">
            <p>
              Global Hope Initiative was founded in 2014 by a group of passionate humanitarian workers
              who believed that sustainable development and compassionate aid could transform lives
              and communities around the world.
            </p>
            <p>
              What started as a small water project in rural Kenya has grown into a comprehensive
              organization working across multiple continents. We focus on sustainable solutions that
              empower communities to create lasting change, rather than temporary relief.
            </p>
            <p>
              Over the past decade, we have helped over 21,000 people across 15 countries through
              projects in water and sanitation, education, healthcare, economic development, and
              emergency relief. Our approach combines local knowledge with global expertise,
              ensuring every project is culturally appropriate and sustainable.
            </p>
          </div>
        </div>
      </Section>

      <Section background="gray">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <div className="p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 text-lg">
                To create sustainable, lasting change in underserved communities worldwide through
                comprehensive development programs, emergency relief, and community empowerment
                initiatives that address root causes of poverty and inequality.
              </p>
            </div>
          </Card>

          <Card>
            <div className="p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 text-lg">
                A world where every person has access to clean water, quality education, healthcare,
                and economic opportunities. We envision resilient communities capable of sustaining
                their own development and supporting future generations.
              </p>
            </div>
          </Card>
        </div>
      </Section>

      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Integrity</h3>
                <p className="text-gray-700">
                  We operate with transparency and accountability in all our actions
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Collaboration</h3>
                <p className="text-gray-700">
                  We partner with local communities to design and implement solutions
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Impact</h3>
                <p className="text-gray-700">
                  We focus on measurable, sustainable outcomes that create lasting change
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Eye className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Respect</h3>
                <p className="text-gray-700">
                  We honor cultural diversity and local knowledge in all our work
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Leadership Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet the dedicated professionals leading our mission to create positive change
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.id}>
              <div className="p-6 text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-4xl mx-auto mb-4">
                  {member.name.split(' ').map(n => n.charAt(0)).join('')}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="blue">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Partners & Supporters
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            We are grateful for the support of our partners who share our vision of a better world.
            Together, we amplify our impact and reach more communities in need.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <div className="h-20 bg-white rounded-lg flex items-center justify-center text-gray-400 font-semibold">
              Partner 1
            </div>
            <div className="h-20 bg-white rounded-lg flex items-center justify-center text-gray-400 font-semibold">
              Partner 2
            </div>
            <div className="h-20 bg-white rounded-lg flex items-center justify-center text-gray-400 font-semibold">
              Partner 3
            </div>
            <div className="h-20 bg-white rounded-lg flex items-center justify-center text-gray-400 font-semibold">
              Partner 4
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
