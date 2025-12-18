import { Link } from 'react-router-dom';
import { Heart, Users, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function YogaTherapy() {
  const programs = [
    {
      title: 'Chronic Pain Management',
      description: 'Therapeutic practices to reduce pain, improve mobility, and enhance quality of life for those living with chronic pain conditions.',
      duration: '8-12 weeks',
      format: 'Individual sessions',
    },
    {
      title: 'Stress & Anxiety Relief',
      description: 'Evidence-based techniques to calm the nervous system, reduce anxiety, and build resilience in the face of life\'s challenges.',
      duration: '6-10 weeks',
      format: 'Individual or small group',
    },
    {
      title: 'Trauma-Informed Yoga',
      description: 'Gentle, safe practices designed to support healing from trauma and PTSD, focusing on embodiment and nervous system regulation.',
      duration: '12+ weeks',
      format: 'Individual sessions',
    },
    {
      title: 'Women\'s Health & Hormonal Balance',
      description: 'Specialized yoga therapy for menstrual health, fertility, pregnancy, postpartum, and menopause support.',
      duration: '8-12 weeks',
      format: 'Individual sessions',
    },
    {
      title: 'Digestive Health',
      description: 'Targeted practices to support digestive function, reduce inflammation, and promote gut-brain health.',
      duration: '6-10 weeks',
      format: 'Individual sessions',
    },
    {
      title: 'Sleep & Restorative Health',
      description: 'Restorative practices and sleep hygiene techniques to improve sleep quality and enhance overall vitality.',
      duration: '6-8 weeks',
      format: 'Individual or small group',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-teal-700/60 z-10" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1651077920873-ac1be1b82290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwcHJhY3RpY2UlMjBzdHVkaW98ZW58MXx8fHwxNzY0ODM4NzM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Yoga therapy practice"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center max-w-4xl mx-auto px-4">
          <h1 className="mb-4 text-white">Yoga Therapy</h1>
          <p className="text-white opacity-90">
            Evidence-based therapeutic practices for healing and transformation
          </p>
        </div>
      </section>

      {/* Approach Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="mb-6 text-emerald-700">What is Yoga Therapy?</h2>
          <p className="text-gray-700 mb-4">
            Yoga therapy is the professional application of the principles and practices of 
            yoga to promote health and well-being within a therapeutic relationship that 
            includes a personalized assessment, goal setting, lifestyle management, and 
            yoga practices for individuals or small groups.
          </p>
          <p className="text-gray-700">
            Unlike general yoga classes, yoga therapy is tailored specifically to your 
            unique needs, health conditions, and goals. It's a collaborative process where 
            we work together to create sustainable practices that support your healing journey.
          </p>
        </div>

        {/* Approach Details */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <Heart className="text-emerald-600 mb-4" size={32} />
            <h3 className="mb-3 text-emerald-700">Personalized</h3>
            <p className="text-gray-600">
              Every practice is designed specifically for you, taking into account your 
              health history, current conditions, abilities, and personal goals.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <Users className="text-emerald-600 mb-4" size={32} />
            <h3 className="mb-3 text-emerald-700">Evidence-Based</h3>
            <p className="text-gray-600">
              Our approach integrates traditional yogic wisdom with current research and 
              clinical best practices in therapeutic yoga.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <Calendar className="text-emerald-600 mb-4" size={32} />
            <h3 className="mb-3 text-emerald-700">Sustainable</h3>
            <p className="text-gray-600">
              We focus on creating realistic, manageable practices that fit into your 
              daily life and support long-term wellness.
            </p>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-emerald-700 text-center">Who Can Benefit?</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              'Individuals with chronic pain or illness',
              'Those experiencing stress, anxiety, or depression',
              'People healing from trauma or PTSD',
              'Anyone with sleep difficulties',
              'Those managing autoimmune conditions',
              'Individuals seeking support during major life transitions',
              'People with digestive or hormonal imbalances',
              'Anyone wanting to deepen their mind-body connection',
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="mb-12 text-emerald-700 text-center">Yoga Therapy Programs</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="mb-3 text-emerald-700">{program.title}</h3>
              <p className="text-gray-700 mb-4">{program.description}</p>
              <div className="space-y-2 text-gray-600">
                <p>
                  <span className="text-gray-500">Duration:</span> {program.duration}
                </p>
                <p>
                  <span className="text-gray-500">Format:</span> {program.format}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Method */}
      <section className="bg-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-emerald-700 text-center">The Therapeutic Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-emerald-700">1</span>
              </div>
              <h3 className="mb-2 text-emerald-700">Assessment</h3>
              <p className="text-gray-600">
                Comprehensive intake to understand your health history, current concerns, 
                and goals.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-emerald-700">2</span>
              </div>
              <h3 className="mb-2 text-emerald-700">Plan Development</h3>
              <p className="text-gray-600">
                Creation of a personalized practice plan with specific techniques and 
                recommendations.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-emerald-700">3</span>
              </div>
              <h3 className="mb-2 text-emerald-700">Implementation</h3>
              <p className="text-gray-600">
                Guided practice sessions where you learn and refine techniques with ongoing 
                support.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-emerald-700">4</span>
              </div>
              <h3 className="mb-2 text-emerald-700">Evaluation</h3>
              <p className="text-gray-600">
                Regular assessment of progress and refinement of practices to optimize 
                outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="mb-8 text-emerald-700 text-center">What to Expect in Sessions</h2>
        <div className="space-y-6 text-gray-700">
          <p>
            Yoga therapy sessions are typically 60-90 minutes and include a combination of:
          </p>
          <ul className="space-y-3 ml-6">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
              <span><strong>Gentle movement practices (asana)</strong> adapted to your needs and abilities</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
              <span><strong>Breathing techniques (pranayama)</strong> to regulate the nervous system</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
              <span><strong>Meditation and mindfulness practices</strong> for mental clarity and emotional regulation</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
              <span><strong>Guided relaxation (yoga nidra)</strong> for deep restoration</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
              <span><strong>Lifestyle counseling</strong> including sleep, nutrition, and daily routines</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
              <span><strong>Home practice development</strong> with written materials and recordings</span>
            </li>
          </ul>
          <p className="mt-6 bg-emerald-50 border border-emerald-200 rounded-lg p-6">
            <strong>Important:</strong> No prior yoga experience is necessary. All practices 
            are adapted to your current abilities and can be modified for any physical 
            limitations or health concerns.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-12 text-center text-white">
          <h2 className="mb-4 text-white">Ready to Begin Your Healing Journey?</h2>
          <p className="mb-8 opacity-90 max-w-2xl mx-auto">
            Schedule a complimentary consultation to discuss your needs and learn how 
            yoga therapy can support your wellness goals.
          </p>
          <Link
            to="/book-meeting"
            className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-3 rounded-full hover:bg-emerald-50 transition-colors"
          >
            Book Your Free Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
