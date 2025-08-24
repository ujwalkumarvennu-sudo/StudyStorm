import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-6" data-testid="text-page-title">About Study Storm</h1>
        <p className="text-xl text-study-muted max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          We're passionate about transforming the way students learn and succeed in their academic journey.
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-study-gray rounded-lg p-8 mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center" data-testid="text-mission-title">Our Mission</h2>
        <p className="text-lg text-center max-w-4xl mx-auto" data-testid="text-mission-desc">
          Study Storm was born from the belief that every student deserves access to powerful, intuitive learning tools. 
          We combine cutting-edge technology with proven educational methodologies to create an ecosystem where students 
          can organize their thoughts, retain knowledge effectively, and achieve their academic goals.
        </p>
      </div>

      {/* Team Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-team-title">Meet Our Team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Team Member 1 */}
          <div className="bg-study-gray p-6 rounded-lg text-center hover:bg-opacity-80 transition-all" data-testid="member-alex">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-2xl font-bold text-white">
              AJ
            </div>
            <h3 className="text-xl font-semibold mb-2">Alex Johnson</h3>
            <p className="text-study-yellow font-semibold mb-2">CEO & Founder</p>
            <p className="text-study-muted text-sm">Former Stanford CS student who struggled with traditional study methods and decided to build something better.</p>
          </div>

          {/* Team Member 2 */}
          <div className="bg-study-gray p-6 rounded-lg text-center hover:bg-opacity-80 transition-all" data-testid="member-sarah">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-r from-pink-400 to-pink-600 flex items-center justify-center text-2xl font-bold text-white">
              SC
            </div>
            <h3 className="text-xl font-semibold mb-2">Sarah Chen</h3>
            <p className="text-study-yellow font-semibold mb-2">CTO</p>
            <p className="text-study-muted text-sm">MIT graduate with expertise in educational technology and machine learning algorithms.</p>
          </div>

          {/* Team Member 3 */}
          <div className="bg-study-gray p-6 rounded-lg text-center hover:bg-opacity-80 transition-all" data-testid="member-mike">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-2xl font-bold text-white">
              MR
            </div>
            <h3 className="text-xl font-semibold mb-2">Mike Rodriguez</h3>
            <p className="text-study-yellow font-semibold mb-2">Head of Design</p>
            <p className="text-study-muted text-sm">UX designer passionate about creating intuitive interfaces that make learning enjoyable and accessible.</p>
          </div>

          {/* Team Member 4 */}
          <div className="bg-study-gray p-6 rounded-lg text-center hover:bg-opacity-80 transition-all" data-testid="member-emily">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-r from-purple-400 to-purple-600 flex items-center justify-center text-2xl font-bold text-white">
              EW
            </div>
            <h3 className="text-xl font-semibold mb-2">Dr. Emily Watson</h3>
            <p className="text-study-yellow font-semibold mb-2">Education Specialist</p>
            <p className="text-study-muted text-sm">PhD in Educational Psychology with 15 years of experience in cognitive learning research.</p>
          </div>

          {/* Team Member 5 */}
          <div className="bg-study-gray p-6 rounded-lg text-center hover:bg-opacity-80 transition-all" data-testid="member-james">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center text-2xl font-bold text-white">
              JK
            </div>
            <h3 className="text-xl font-semibold mb-2">James Kim</h3>
            <p className="text-study-yellow font-semibold mb-2">Lead Developer</p>
            <p className="text-study-muted text-sm">Full-stack engineer specializing in React and scalable web applications for educational platforms.</p>
          </div>

          {/* Team Member 6 */}
          <div className="bg-study-gray p-6 rounded-lg text-center hover:bg-opacity-80 transition-all" data-testid="member-lisa">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-r from-indigo-400 to-indigo-600 flex items-center justify-center text-2xl font-bold text-white">
              LT
            </div>
            <h3 className="text-xl font-semibold mb-2">Lisa Thompson</h3>
            <p className="text-study-yellow font-semibold mb-2">Community Manager</p>
            <p className="text-study-muted text-sm">Dedicated to building and supporting our growing community of students and educators worldwide.</p>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-study-gray rounded-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-contact-title">Get In Touch</h2>
        <div className="max-w-2xl mx-auto">
          <form className="space-y-6" data-testid="form-contact">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="Enter your first name"
                  className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                  data-testid="input-firstname"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Enter your last name"
                  className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                  data-testid="input-lastname"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="input-email"
              />
            </div>
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Select>
                <SelectTrigger className="bg-study-dark border-study-muted focus:border-study-yellow text-white" data-testid="select-subject">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent className="bg-study-gray border-study-muted text-white">
                  <SelectItem value="general">General Inquiry</SelectItem>
                  <SelectItem value="feature">Feature Request</SelectItem>
                  <SelectItem value="bug">Bug Report</SelectItem>
                  <SelectItem value="partnership">Partnership</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={5}
                placeholder="Tell us how we can help you..."
                className="bg-study-dark border-study-muted focus:border-study-yellow text-white"
                data-testid="textarea-message"
              />
            </div>
            <div className="text-center">
              <Button
                type="submit"
                className="bg-study-yellow text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-all transform hover:scale-105"
                data-testid="button-submit-contact"
              >
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
