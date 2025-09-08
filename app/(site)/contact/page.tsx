"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 👉 Send data to your API (e.g., /api/contact)
    console.log("Submitted:", form)
  }

  return (
    <div className="max-w-4xl mx-auto py-12 space-y-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
        <p className="text-gray-600">
          Have questions about buying, selling, or renting land in Gujarat? Get in touch with us.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-sm border">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <Input
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <Input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <Input
              type="tel"
              name="phone"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <Textarea
              name="message"
              placeholder="How can we help you?"
              value={form.message}
              onChange={handleChange}
              rows={4}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Send Message
          </Button>
        </form>

        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Our Office</h2>
            <p className="text-gray-600 mt-2">
              GujaratPlots.in <br />
              Ahmedabad, Gujarat, India
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900">Call Us</h2>
            <p className="text-gray-600 mt-2">+91 98765 43210</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900">Email Us</h2>
            <p className="text-gray-600 mt-2">support@gujaratplots.in</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900">Find Us on Map</h2>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.567708110295!2d72.57136231542912!3d23.022505184953594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f84fbbdb1b%3A0xa4b0d9a66e3f7c07!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1631884685621!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  )
}