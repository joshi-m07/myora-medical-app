"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Zap, Mic, FileText, Brain, CheckCircle2, Users, TrendingUp, Shield } from "lucide-react"
import Image from "next/image"

export default function LandingPage() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/myora-logo.jpg"
              alt="PSG Hospitals Logo"
              width={40}
              height={40}
              className="rounded-lg shadow-lg"
            />
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                MYORA
              </span>
              <span className="text-xs font-semibold text-blue-600">PSG Hospitals</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/login" className="px-6 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Login
            </Link>
            <Link
              href="/signup"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 font-medium shadow-md"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full border border-blue-200">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-blue-700">AI-Powered Cardiology Documentation</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Automated EMR Documentation
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Advanced AI-powered voice and handwriting recognition system for automated EMR documentation in
                  cardiology. Save time, reduce errors, and focus on patient care.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/signup"
                  className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/dashboard"
                  className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                >
                  Go to Dashboard <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-8 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-3xl font-bold text-gray-900">500+</div>
                  <p className="text-sm text-gray-600">Cardiologists</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">98%</div>
                  <p className="text-sm text-gray-600">Accuracy Rate</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">2M+</div>
                  <p className="text-sm text-gray-600">Records Processed</p>
                </div>
              </div>
            </div>

            {/* Right Visual - Medical Image */}
            <div className="relative h-96 lg:h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 h-full">
                <Image
                  src="/medical-doctor-with-tablet-reviewing-patient-recor.jpg"
                  alt="PSG Hospitals cardiology documentation system"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Powerful Features for Cardiology</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Specialized tools designed for cardiology documentation and patient care
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Mic,
                title: "Voice to Text",
                description:
                  "Convert voice notes to text with advanced speech recognition. Perfect for capturing cardiology findings during patient rounds.",
                color: "from-blue-500 to-blue-600",
              },
              {
                icon: FileText,
                title: "OCR Recognition",
                description:
                  "Upload photos or documents to extract text automatically. Supports handwritten and printed cardiology reports.",
                color: "from-cyan-500 to-blue-500",
              },
              {
                icon: Brain,
                title: "Smart Summarization",
                description:
                  "Generate concise summaries of patient notes in EMR template format. AI-powered cardiology analysis.",
                color: "from-blue-600 to-indigo-600",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl cursor-pointer"
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}
                ></div>
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-bold text-gray-900">Why PSG Hospitals Cardiology Chooses This System</h2>
              <div className="space-y-6">
                {[
                  {
                    icon: TrendingUp,
                    title: "Save 2+ Hours Daily",
                    description: "Reduce documentation time by up to 70% with AI automation",
                  },
                  {
                    icon: Shield,
                    title: "HIPAA Compliant",
                    description: "Enterprise-grade security and privacy for patient data",
                  },
                  {
                    icon: Users,
                    title: "Easy Integration",
                    description: "Works seamlessly with your existing EMR systems",
                  },
                  { icon: CheckCircle2, title: "99.9% Uptime", description: "Reliable service you can depend on" },
                ].map((benefit, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100">
                        <benefit.icon className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-96 lg:h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl shadow-2xl p-8 text-white h-full flex flex-col justify-center">
                <div className="space-y-6">
                  <div>
                    <div className="text-5xl font-bold mb-2">70%</div>
                    <p className="text-blue-100">Time Saved on Documentation</p>
                  </div>
                  <div className="border-t border-blue-400 pt-6">
                    <div className="text-4xl font-bold mb-2">98%</div>
                    <p className="text-blue-100">Accuracy in Text Recognition</p>
                  </div>
                  <div className="border-t border-blue-400 pt-6">
                    <div className="text-4xl font-bold mb-2">24/7</div>
                    <p className="text-blue-100">Customer Support Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Trusted by Cardiology Leaders</h2>
            <p className="text-xl text-gray-600">Join cardiologists improving their workflow with PSG Hospitals</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Rajesh Kumar",
                role: "Senior Cardiologist",
                quote: "This system has transformed how I document patient encounters. I save hours every shift.",
                initials: "RK",
              },
              {
                name: "Dr. Priya Sharma",
                role: "Interventional Cardiologist",
                quote: "The accuracy is impressive. I trust this system to handle my clinical documentation.",
                initials: "PS",
              },
              {
                name: "Dr. Arun Patel",
                role: "Cardiac Surgeon",
                quote: "Finally, a tool that understands the complexity of cardiology documentation.",
                initials: "AP",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.initials}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-5xl font-bold mb-6">Ready to Transform Your Cardiology Workflow?</h2>
          <p className="text-xl mb-10 text-blue-100 max-w-2xl mx-auto">
            Join cardiologists at PSG Hospitals using this system to streamline documentation and improve patient care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              Go to Dashboard <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">PSG Hospitals</span>
              </div>
              <p className="text-sm">Cardiology Department - AI Documentation System</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    HIPAA
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>
              &copy; 2025 PSG Hospitals Cardiology Department. All rights reserved. | AI-Powered Cardiology
              Documentation
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
