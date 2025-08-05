
import { Users, Target, Heart, Award, Globe, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Tanveer singh",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Passionate web developer and storyteller, Sarah started BlogVerse to empower writers worldwide.",
    },
  ]

  const values = [
    {
      icon: Heart,
      title: "Authenticity",
      description:
        "We believe every story matters and every voice deserves to be heard with genuine respect and appreciation.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Building meaningful connections between writers and readers across cultures, backgrounds, and experiences.",
    },
    {
      icon: Award,
      title: "Quality",
      description:
        "Maintaining high standards for content while providing tools that help writers craft their best work.",
    },
    {
      icon: Globe,
      title: "Accessibility",
      description:
        "Making storytelling accessible to everyone, regardless of their background, experience, or location.",
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <section className="text-center py-20 relative">
        <div className="absolute inset-0 hero-gradient opacity-10 rounded-3xl blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-2xl">
              <Sparkles className="text-purple-600" size={32} />
            </div>
          </div>

          <h1
            className="text-6xl md:text-7xl font-extrabold gradient-text mb-6"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            About BlogVerse
          </h1>
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We're on a mission to democratize storytelling and create a world where every voice can be heard, every
            story can be shared, and every reader can discover content that truly resonates.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="glass-effect p-12 lg:p-20 rounded-3xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold gradient-text mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
                Our Mission
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                BlogVerse was born from a simple belief: everyone has a story worth telling. We've created a platform
                that empowers writers to share their authentic voices while connecting readers with content that
                inspires, educates, and entertains.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you're a seasoned author or writing your first blog post, BlogVerse provides the tools,
                community, and audience you need to make your mark in the digital storytelling landscape.
              </p>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=400&width=600"
                alt="People writing and reading"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-2xl shadow-xl">
                <Target className="mb-2" size={32} />
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-sm opacity-90">Stories Published</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            Our Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            These core principles guide everything we do and shape the community we're building together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="glass-effect p-8 rounded-3xl group hover:shadow-2xl transition-all duration-300"
            >
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <value.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The passionate individuals working behind the scenes to make BlogVerse the best platform for storytellers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="glass-effect p-8 rounded-3xl text-center group hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative mb-6">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-purple-200 group-hover:border-purple-400 transition-colors duration-300"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full border-4 border-white"></div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{member.name}</h3>
              <p className="text-purple-600 font-semibold mb-4">{member.role}</p>
              <p className="text-gray-600 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="glass-effect p-12 lg:p-20 rounded-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              BlogVerse by the Numbers
            </h2>
            <p className="text-xl text-gray-600">Our growing community's impact in numbers</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">10K+</div>
              <div className="text-gray-600 font-medium">Active Writers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">50K+</div>
              <div className="text-gray-600 font-medium">Published Stories</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">1M+</div>
              <div className="text-gray-600 font-medium">Monthly Readers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">150+</div>
              <div className="text-gray-600 font-medium">Countries</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="glass-effect p-12 lg:p-20 rounded-3xl text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10"></div>
          <div className="relative z-10">
            <h2 className="text-5xl font-bold gradient-text mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Join Our Story
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Become part of a community that celebrates creativity, authenticity, and the power of shared stories.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/signup" className="btn-primary text-xl px-12 py-6">
                Start Writing
              </Link>
              <Link to="/blogs" className="btn-secondary text-xl px-12 py-6">
                Explore Stories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
