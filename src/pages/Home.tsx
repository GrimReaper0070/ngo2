import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, Globe, TrendingUp } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import { supabase } from '../lib/supabase';

interface Project {
  id: string;
  title: string;
  short_description: string;
  image_url: string;
  category: string;
  location: string;
  people_helped: number;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  location: string;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image_url: string;
  category: string;
  published_at: string;
  slug: string;
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [stats, setStats] = useState({
    peopleHelped: 0,
    projectsCompleted: 0,
    countriesServed: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: projectsData } = await supabase
      .from('projects')
      .select('*')
      .eq('featured', true)
      .limit(3);

    const { data: testimonialsData } = await supabase
      .from('testimonials')
      .select('*')
      .eq('featured', true)
      .limit(3);

    const { data: blogData } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false })
      .limit(3);

    const { data: allProjects } = await supabase
      .from('projects')
      .select('people_helped, status, location');

    if (projectsData) setProjects(projectsData);
    if (testimonialsData) setTestimonials(testimonialsData);
    if (blogData) setBlogPosts(blogData);

    if (allProjects) {
      const totalPeople = allProjects.reduce((sum, p) => sum + (p.people_helped || 0), 0);
      const completed = allProjects.filter((p) => p.status === 'completed').length;
      const countries = new Set(allProjects.map((p) => p.location)).size;

      setStats({
        peopleHelped: totalPeople,
        projectsCompleted: completed,
        countriesServed: countries,
      });
    }
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  return (
    <div className="pt-20">
      <div
        className="relative h-[600px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      >
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-3xl">
            Transforming Lives Through Compassion and Action
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Join us in creating lasting change for communities in need around the world
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/donate">
              <Button variant="primary" size="lg">
                Donate Now
              </Button>
            </Link>
            <Link to="/get-involved">
              <Button variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20">
                Become a Volunteer
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <Section background="white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-4xl font-bold text-gray-900 mb-2">
              {formatNumber(stats.peopleHelped)}+
            </h3>
            <p className="text-gray-600">People Helped</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-4xl font-bold text-gray-900 mb-2">
              {stats.projectsCompleted}+
            </h3>
            <p className="text-gray-600">Projects Completed</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Globe className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-4xl font-bold text-gray-900 mb-2">
              {stats.countriesServed}+
            </h3>
            <p className="text-gray-600">Countries Served</p>
          </div>
        </div>
      </Section>

      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our ongoing initiatives making a real difference in communities worldwide
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {projects.map((project) => (
            <Card key={project.id} hover>
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full">
                    {project.category}
                  </span>
                  <span className="text-sm text-gray-500">{project.location}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.short_description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {formatNumber(project.people_helped)} people helped
                  </span>
                  <ArrowRight className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center">
          <Link to="/projects">
            <Button variant="outline" size="lg">
              View All Projects
            </Button>
          </Link>
        </div>
      </Section>

      <Section background="blue">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Stories of Impact
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from the people whose lives have been transformed by your generosity
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id}>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">&ldquo;{testimonial.content}&rdquo;</p>
                <p className="text-sm text-blue-600 mt-4 capitalize">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest News & Updates
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay informed about our latest activities and impact stories
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {blogPosts.map((post) => (
            <Card key={post.id} hover>
              <img
                src={post.image_url}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(post.published_at).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-blue-600 font-medium hover:text-blue-700 inline-flex items-center"
                >
                  Read More <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center">
          <Link to="/blog">
            <Button variant="outline" size="lg">
              View All Articles
            </Button>
          </Link>
        </div>
      </Section>

      <Section background="gray">
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <Heart className="h-16 w-16 mx-auto mb-6" fill="currentColor" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Your Support Makes a Difference
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Every donation helps us reach more people and create lasting positive change
          </p>
          <Link to="/donate">
            <Button variant="outline" size="lg" className="bg-white text-blue-600 hover:bg-gray-100 border-white">
              Make a Donation Today
            </Button>
          </Link>
        </div>
      </Section>
    </div>
  );
}
