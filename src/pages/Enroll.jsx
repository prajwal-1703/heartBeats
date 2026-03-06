import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, Wifi, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const courses = [
  {
    id: '1',
    title: 'Beginner Flute Course',
    level: 'beginner',
    duration: '3 Months',
    mode: ['online', 'offline'],
    price: 8000
  },
  {
    id: '2',
    title: 'Intermediate Course',
    level: 'intermediate',
    duration: '6 Months',
    mode: ['online', 'offline'],
    price: 15000
  },
  {
    id: '3',
    title: 'Advanced Training',
    level: 'advanced',
    duration: '12 Months',
    mode: ['offline'],
    price: 30000
  },
  {
    id: '4',
    title: 'Vocal + Flute Integration',
    level: 'master',
    duration: '6 Months',
    mode: ['offline'],
    price: 25000
  }
];

const experienceLevels = [
  { value: 'complete-beginner', label: 'Complete Beginner' },
  { value: 'some-experience', label: 'Some Experience' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
];

export default function Enroll() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [formData, setFormData] = useState({
    student_name: '',
    student_email: '',
    student_phone: '',
    country: '',
    experience_level: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get('course');
    if (courseId) {
      const course = courses.find(c => c.id === courseId);
      if (course) setSelectedCourse(course);
    }
  }, []);

  const enrollMutation = useMutation({
    mutationFn: async (data) => {
      return base44.entities.Enrollment.create({
        ...data,
        course_id: selectedCourse.id,
        course_title: selectedCourse.title,
        enrollment_status: 'pending',
        payment_status: 'pending'
      });
    },
    onSuccess: () => {
      setSubmitted(true);
      toast.success('Enrollment submitted successfully!');
    }
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    enrollMutation.mutate(formData);
  };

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
          <h1 className="text-3xl font-serif text-foreground mb-4">Enrollment Submitted!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for enrolling in {selectedCourse?.title}. Our team will contact you 
            within 24 hours to discuss batch timings and payment options.
          </p>
          <Link to={createPageUrl('Home')}>
            <Button className="rounded-full">Back to Home</Button>
          </Link>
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
              Begin Your Journey
            </p>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">
              <span className="text-secondary">Enroll</span> in a Course
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              Take the first step towards mastering the sacred art of Hindustani classical flute.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Course Selection */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-serif text-foreground mb-4">Select a Course</h2>
            <div className="space-y-4">
              {courses.map((course) => (
                <Card
                  key={course.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedCourse?.id === course.id ? 'ring-2 ring-accent' : ''
                  }`}
                  onClick={() => setSelectedCourse(course)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-foreground">{course.title}</h3>
                      <Badge variant="outline" className="capitalize text-xs">
                        {course.level}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mb-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {course.duration}
                      </span>
                      {course.mode.includes('online') && (
                        <span className="flex items-center gap-1">
                          <Wifi className="w-3 h-3" />
                          Online
                        </span>
                      )}
                      {course.mode.includes('offline') && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          Offline
                        </span>
                      )}
                    </div>
                    <p className="text-lg font-serif font-bold text-foreground">
                      ₹{course.price.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Enrollment Form */}
          <div className="lg:col-span-2">
            {selectedCourse ? (
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">
                    Enroll in {selectedCourse.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.student_name}
                          onChange={(e) => handleChange('student_name', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.student_email}
                          onChange={(e) => handleChange('student_email', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.student_phone}
                          onChange={(e) => handleChange('student_phone', e.target.value)}
                          required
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

                    <div className="space-y-2">
                      <Label>Experience Level *</Label>
                      <Select
                        value={formData.experience_level}
                        onValueChange={(value) => handleChange('experience_level', value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your experience" />
                        </SelectTrigger>
                        <SelectContent>
                          {experienceLevels.map((level) => (
                            <SelectItem key={level.value} value={level.value}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleChange('notes', e.target.value)}
                        placeholder="Tell us about your musical background or any questions..."
                        rows={4}
                      />
                    </div>

                    <div className="bg-muted rounded-xl p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-foreground">{selectedCourse.title}</p>
                          <p className="text-sm text-muted-foreground">{selectedCourse.duration}</p>
                        </div>
                        <p className="text-2xl font-serif font-bold text-foreground">
                          ₹{selectedCourse.price.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-accent hover:bg-accent/90 rounded-full"
                      disabled={enrollMutation.isPending}
                    >
                      {enrollMutation.isPending ? 'Submitting...' : 'Submit Enrollment'}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Payment details will be shared after enrollment confirmation.
                    </p>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <Card className="h-96 flex items-center justify-center">
                <p className="text-muted-foreground">
                  Please select a course from the left to continue
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}