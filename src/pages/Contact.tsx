import { useState } from 'react';
import { MapPin, Phone, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    whatsapp: '',
    tourPlace: '',
    comment: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/xjggwrnb', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitting(false);
        setIsSubmitted(true);
      } else {
        console.error('Form submission failed');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      address: '',
      whatsapp: '',
      tourPlace: '',
      comment: '',
    });
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-8 bg-gradient-to-b from-muted/50 to-background">
        <div className="container px-4 text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground animate-fade-in-up">
            Contact Us
          </h1>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-6 -mt-6">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto">
            {/* Info Text */}
            <div className="travel-card p-6 mb-6 text-center bg-gradient-to-r from-primary/5 to-secondary/5">
              <p className="text-foreground font-medium">
                To join us on upcoming tours or to give us your valuable feedback, please fill out the form below
              </p>
            </div>

            {/* Success State */}
            {isSubmitted ? (
              <div className="travel-card p-12 text-center animate-scale-in">
                <div className="flex justify-center mb-6">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-forest text-secondary-foreground">
                    <CheckCircle size={40} />
                  </div>
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                  Thank You!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Your message has been received. We'll get back to you soon!
                </p>
                <Button onClick={resetForm} className="bg-gradient-sky hover:opacity-90">
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="travel-card p-6 sm:p-8 animate-fade-in-up">
                <div className="space-y-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <MessageCircle size={16} className="text-primary" />
                      Your Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className="bg-background"
                    />
                  </div>

                  {/* Address */}
                  <div className="space-y-2">
                    <Label htmlFor="address" className="flex items-center gap-2">
                      <MapPin size={16} className="text-primary" />
                      Address
                    </Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your address"
                      required
                      className="bg-background"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div className="space-y-2">
                    <Label htmlFor="whatsapp" className="flex items-center gap-2">
                      <Phone size={16} className="text-primary" />
                      WhatsApp Number
                    </Label>
                    <Input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="+880 1XXX XXXXXX"
                      required
                      className="bg-background"
                    />
                  </div>

                  {/* Tour Place */}
                  <div className="space-y-2">
                    <Label htmlFor="tourPlace" className="flex items-center gap-2">
                      <MapPin size={16} className="text-secondary" />
                      Tour Place (if joining a tour)
                    </Label>
                    <Input
                      id="tourPlace"
                      name="tourPlace"
                      value={formData.tourPlace}
                      onChange={handleChange}
                      placeholder="Which tour are you interested in?"
                      className="bg-background"
                    />
                  </div>

                  {/* Comment */}
                  <div className="space-y-2">
                    <Label htmlFor="comment">Your Message / Feedback</Label>
                    <Textarea
                      id="comment"
                      name="comment"
                      value={formData.comment}
                      onChange={handleChange}
                      placeholder="Share your thoughts, questions, or feedback..."
                      rows={5}
                      required
                      className="bg-background resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-gradient-sky hover:opacity-90 text-primary-foreground"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send size={18} />
                        Send Message
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
