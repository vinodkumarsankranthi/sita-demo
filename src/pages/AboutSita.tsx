import { Award, BookOpen, Heart, Users } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AboutSita() {
  const certifications = [
    {
      title: 'Certified Yoga Therapist (C-IAYT)',
      organization: 'International Association of Yoga Therapists',
      year: '2015',
    },
    {
      title: 'Ayurvedic Health Counselor',
      organization: 'American Institute of Vedic Studies',
      year: '2012',
    },
    {
      title: 'Advanced Kosha Model Practitioner',
      organization: 'Institute for Integrative Wellness',
      year: '2018',
    },
    {
      title: 'E-RYT 500',
      organization: 'Yoga Alliance',
      year: '2010',
    },
    {
      title: 'Mindfulness-Based Stress Reduction',
      organization: 'Center for Mindfulness, UMass Medical School',
      year: '2014',
    },
    {
      title: 'Trauma-Informed Yoga',
      organization: 'Trauma Center at JRI',
      year: '2016',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-teal-700/60 z-10" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1551992315-907fbf183932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHRoZXJhcHklMjBuYXR1cmV8ZW58MXx8fHwxNzY0ODM4NzM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Wellness therapy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center max-w-4xl mx-auto px-4">
          <h1 className="mb-4 text-white">About Sita</h1>
          <p className="text-white opacity-90">
            Guiding you toward wholeness through ancient wisdom and modern practice
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-lg">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1641391400871-3a6578a11d5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWVkaXRhdGlvbiUyMHBlYWNlZnVsfGVufDF8fHx8MTc2NDgzODczNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Peaceful meditation practice"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="mb-6 text-emerald-700">My Journey</h2>
            <p className="text-gray-700 mb-4">
              My path to holistic wellness began over 15 years ago when I discovered the 
              transformative power of yoga during a personal health crisis. This profound 
              experience led me to dedicate my life to helping others find their own path 
              to healing and wholeness.
            </p>
            <p className="text-gray-700 mb-4">
              Through years of study and practice, I've integrated the ancient sciences of 
              Yoga Therapy and Ayurveda with the profound Kosha model, creating a unique 
              approach that addresses the whole person—body, mind, and spirit.
            </p>
            <p className="text-gray-700">
              I believe that true healing comes from understanding and addressing the root 
              causes of imbalance, not just treating symptoms. My work is rooted in 
              compassion, authenticity, and a deep reverence for the wisdom each person 
              carries within.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Bio */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-emerald-700 text-center">Philosophy & Approach</h2>
          
          <div className="space-y-6 text-gray-700">
            <p>
              My approach is grounded in the understanding that we are multi-dimensional 
              beings. Through the lens of the Pancha Kosha (five layers) model, I help 
              clients explore and heal at every level—from the physical body to the most 
              subtle energetic layers.
            </p>
            
            <p>
              I specialize in working with individuals facing chronic health challenges, 
              stress-related conditions, anxiety, depression, and those seeking deeper 
              meaning and purpose in their lives. My sessions are deeply personalized, 
              honoring each person's unique constitution, life circumstances, and goals.
            </p>
            
            <p>
              Over the years, I've had the privilege of working with hundreds of clients, 
              witnessing remarkable transformations as they reclaim their vitality, find 
              peace with their bodies, and step into more authentic, fulfilling lives.
            </p>
          </div>

          {/* Values/Key Points */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Heart className="text-emerald-600 mb-3" size={32} />
              <h3 className="mb-2 text-emerald-700">Compassionate Care</h3>
              <p className="text-gray-600">
                Creating a safe, non-judgmental space where healing can naturally unfold.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <BookOpen className="text-emerald-600 mb-3" size={32} />
              <h3 className="mb-2 text-emerald-700">Evidence-Based</h3>
              <p className="text-gray-600">
                Integrating traditional wisdom with modern research and clinical experience.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Users className="text-emerald-600 mb-3" size={32} />
              <h3 className="mb-2 text-emerald-700">Holistic Integration</h3>
              <p className="text-gray-600">
                Addressing the whole person through body, breath, mind, and spirit.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Award className="text-emerald-600 mb-3" size={32} />
              <h3 className="mb-2 text-emerald-700">Personalized Practice</h3>
              <p className="text-gray-600">
                Tailoring every recommendation to your unique needs and circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Training */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="mb-12 text-emerald-700 text-center">Certifications & Training</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <Award className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="mb-2 text-emerald-700">{cert.title}</h3>
                  <p className="text-gray-600 mb-1">{cert.organization}</p>
                  <p className="text-gray-500">{cert.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center">
          <p className="text-gray-700">
            I am committed to ongoing learning and regularly attend advanced trainings, 
            workshops, and conferences to stay current with the latest developments in 
            integrative wellness and therapeutic practices.
          </p>
        </div>
      </section>
    </div>
  );
}
