import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, Music, CheckCircle, Wifi, MapPin, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
];

const experienceLevels = [
  { value: 'complete-beginner', label: 'Complete Beginner - Never played any instrument' },
  { value: 'some-experience', label: 'Some Experience - Played other instruments' },
  { value: 'intermediate', label: 'Intermediate - 1-2 years of flute practice' },
  { value: 'advanced', label: 'Advanced - 3+ years of serious practice' }
];

export default function BookTrial() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferred_date: '',
    preferred_time: '',
    experience_level: '',
    learning_mode: 'online',
    country: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const bookingMutation = useMutation({
    mutationFn: async (data) => {
      return base44.entities.TrialBooking.create(data);
    },
    onSuccess: () => {
      setSubmitted(true);
      toast.success('Trial class booked successfully!');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    bookingMutation.mutate(formData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Get minimum date (tomorrow)
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-serif text-foreground mb-4">Booking Confirmed!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for booking a trial class at Heartbeats Academy. We will contact you shortly
            to confirm your session.
          </p>
          <div className="bg-muted rounded-xl p-6 text-left">
            <h3 className="font-medium mb-4">What happens next?</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs flex-shrink-0">1</span>
                You'll receive a confirmation email within 24 hours
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs flex-shrink-0">2</span>
                Our team will call to discuss your musical goals
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs flex-shrink-0">3</span>
                Join your trial class and begin your journey
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-secondary font-medium tracking-widest uppercase text-sm mb-3">
              Start Your Journey
            </p>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">
              Book a <span className="text-secondary">Trial Class</span>
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              Experience the magic of musical learning with a free introductory session.
              Discover if this ancient art form resonates with your soul.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Book Your Trial</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        required
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        required
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        required
                        placeholder="090964 45667"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={formData.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                        placeholder="India"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date *</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.preferred_date}
                        onChange={(e) => handleChange('preferred_date', e.target.value)}
                        min={minDateStr}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Preferred Time</Label>
                      <Select
                        value={formData.preferred_time}
                        onValueChange={(value) => handleChange('preferred_time', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select time slot" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Experience Level *</Label>
                    <Select
                      value={formData.experience_level}
                      onValueChange={(value) => handleChange('experience_level', value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        {experienceLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <Label>Learning Mode *</Label>
                    <RadioGroup
                      value={formData.learning_mode}
                      onValueChange={(value) => handleChange('learning_mode', value)}
                      className="grid md:grid-cols-2 gap-4"
                    >
                      <div className="flex items-center space-x-3 border border-border rounded-xl p-4 cursor-pointer hover:border-accent transition-colors">
                        <RadioGroupItem value="online" id="online" />
                        <Label htmlFor="online" className="flex items-center gap-2 cursor-pointer">
                          <Wifi className="w-5 h-5 text-accent" />
                          Online (Zoom)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 border border-border rounded-xl p-4 cursor-pointer hover:border-accent transition-colors">
                        <RadioGroupItem value="offline" id="offline" />
                        <Label htmlFor="offline" className="flex items-center gap-2 cursor-pointer">
                          <MapPin className="w-5 h-5 text-accent" />
                          Offline (Pune)
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message (Optional)</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about your musical goals or any questions..."
                      rows={4}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 rounded-full"
                    disabled={bookingMutation.isPending}
                  >
                    {bookingMutation.isPending ? 'Booking...' : 'Book Trial Class'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-serif text-lg mb-4">What to Expect</h3>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Music className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">30-minute session</p>
                      <p className="text-muted-foreground">Introduction to your chosen instrument and basic techniques</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Flexible scheduling</p>
                      <p className="text-muted-foreground">Choose a time that works for you</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Course guidance</p>
                      <p className="text-muted-foreground">Recommendations based on your level</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="font-serif text-lg mb-4">Contact Us Directly</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-secondary" />
                    <a href="tel:09096445667" className="hover:text-secondary transition-colors">
                      090964 45667
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-secondary" />
                    <a href="mailto:info@heartbeats.com" className="hover:text-secondary transition-colors">
                      info@heartbeats.com
                    </a>
                  </li>
                </ul>
                <Button
                  variant="secondary"
                  className="w-full mt-6 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  asChild
                >
                  <a href="https://wa.me/919096445667" target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}