
import type React from "react"

import { useState } from "react"
import { Mail, Phone, Send, MessageSquare, Clock, Sparkles } from "lucide-react"
import toast from "react-hot-toast"

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      toast.success("Message sent successfully! We'll get back to you soon.")
      setFormData({ name: "", email: "", subject: "", message: "" })
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      <section className="text-center py-20 relative">
        <div className="absolute inset-0 hero-gradient opacity-10 rounded-3xl blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-2xl">
              <MessageSquare className="text-purple-600" size={32} />
            </div>
          </div>

          <h1
            className="text-6xl md:text-7xl font-extrabold gradient-text mb-6"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Get in Touch
          </h1>
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Have questions, suggestions, or just want to say hello? We'd love to hear from you. Our team is here to help
            and support your storytelling journey.
          </p>
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-16">
     
        <div className="glass-effect p-8 lg:p-12 rounded-3xl">
          <h2 className="text-3xl font-bold gradient-text mb-8" style={{ fontFamily: "Poppins, sans-serif" }}>
            Send us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-lg font-bold text-gray-800 mb-3">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-lg font-bold text-gray-800 mb-3">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-lg font-bold text-gray-800 mb-3">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 bg-white/80 backdrop-blur-sm"
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="technical">Technical Support</option>
                <option value="feedback">Feedback</option>
                <option value="partnership">Partnership</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-lg font-bold text-gray-800 mb-3">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 bg-white/80 backdrop-blur-sm resize-none"
                placeholder="Tell us how we can help you..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={24} />
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending Message...
                </div>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        </div>

        <div className="space-y-8">
          <div className="glass-effect p-8 rounded-3xl">
            <h3 className="text-2xl font-bold gradient-text mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-xl">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Email Us</h4>
                  <p className="text-gray-600">tanveersinghrajpurohit4@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-green-500 to-teal-500 p-3 rounded-xl">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Call Us</h4>
                  <p className="text-gray-600">+91 81000 81000</p>
                  <p className="text-gray-600">Mon-Fri, 9AM-6PM EST</p>
                </div>
              </div>

  
            </div>
          </div>

          <div className="glass-effect p-8 rounded-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="text-purple-600" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Response Time</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              We typically respond to all inquiries within 24 hours during business days. For urgent technical issues,
              please include "URGENT" in your subject line.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-purple-600" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Quick Help</h3>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              Looking for immediate answers? Check out our frequently asked questions or browse our help documentation.
            </p>
            <button className="text-purple-600 hover:text-purple-700 font-semibold transition-colors duration-300">
              View FAQ →
            </button>
          </div>
        </div>
      </div>

      <section className="py-20">
        <div className="glass-effect p-12 lg:p-20 rounded-3xl text-center">
          <h2 className="text-4xl font-bold gradient-text mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
            Other Ways to Connect
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Join our community on social media or participate in our forums to connect with other writers and get
            support.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-2">Community Forum</h3>
              <p className="text-gray-600 text-sm">Connect with other writers and get peer support</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-2">Social Media</h3>
              <p className="text-gray-600 text-sm">Follow us for updates and writing tips</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-2">Live Chat</h3>
              <p className="text-gray-600 text-sm">Get instant help during business hours</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
