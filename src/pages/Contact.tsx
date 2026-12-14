import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useAddInquiry } from '../hooks/useFirestore';
import { DEFAULT_EVENT_TYPE, MEHENDI_ENABLED } from '../config/siteFeatures';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Divider } from '../components/common/Divider';
import { GlassCard } from '../components/ui/GlassCard';
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle2, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { getTodayDateInputValue } from '../utils/dateInput';

interface ContactFormInputs {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  message: string;
  serviceInterests: string[];
}

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formStep, setFormStep] = useState(0);
  const today = getTodayDateInputValue();
  const addInquiryMutation = useAddInquiry();

  const { register, handleSubmit, formState: { errors }, reset, trigger, control } = useForm<ContactFormInputs>({
    defaultValues: {
      name: '',
      phone: '',
      eventType: DEFAULT_EVENT_TYPE,
      eventDate: '',
      message: '',
      serviceInterests: []
    }
  });

  const selectedServices = useWatch({ control, name: 'serviceInterests' }) || [];
  const selectedEventType = useWatch({ control, name: 'eventType' });
  const selectedEventDate = useWatch({ control, name: 'eventDate' });

  const onSubmit = async (data: ContactFormInputs) => {
    try {
      await addInquiryMutation.mutateAsync({
        ...data,
        email: '',
        whatsappNumber: data.phone,
        location: 'To be confirmed',
        budget: 'Not specified',
        numberOfPeople: 1,
      });
      setSubmitted(true);
      setFormStep(0);
      reset();
    } catch (err) {
      console.error("Failed to submit inquiry:", err);
    }
  };

  const eventOptions = [
    ...(MEHENDI_ENABLED ? [{ value: 'Bridal Mehendi & Makeup Combo', label: 'Bridal Mehendi & Makeup Combo' }] : []),
    { value: 'Bridal Makeup Only', label: 'Bridal Makeup Only' },
    ...(MEHENDI_ENABLED ? [
      { value: 'Bridal Mehendi Only', label: 'Bridal Mehendi Only' },
      { value: 'Engagement Makeup/Mehendi', label: 'Engagement Makeup/Mehendi' },
      { value: 'Family Mehendi/Makeup', label: 'Family Mehendi/Makeup' },
    ] : []),
    { value: 'Reception/Party Glam', label: 'Reception/Party Glam' }
  ];

  const serviceOptions = [
    'Bridal makeup',
    ...(MEHENDI_ENABLED ? ['Bridal mehendi'] : []),
    'Hair styling',
    'Saree or lehenga draping',
    'Reception or occasion makeup',
  ];

  const goToNextStep = async () => {
    const fields: (keyof ContactFormInputs)[] = formStep === 0
      ? ['eventDate']
      : ['name', 'phone'];
    if (await trigger(fields)) setFormStep((current) => Math.min(current + 1, 1));
  };

  return (
    <div className="bg-brand-ivory min-h-screen py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs tracking-widest uppercase text-brand-gold-dark font-bold">Connect With Us</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-brand-green-dark tracking-wide font-bold mt-2">
            Get In Touch
          </h1>
          <p className="font-sans text-sm text-brand-charcoal mt-3">
            Fill out our bridal intake form to reserve your wedding date consultation.
          </p>
          <Divider variant="simple" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Contact Cards & Google Maps */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <h2 className="font-serif text-2xl text-brand-green-dark font-bold mb-4">
              Information
            </h2>
            
            <div className="grid grid-cols-1 gap-5 sm:gap-6">
              
              <div className="flex items-start space-x-4 p-5 rounded border border-brand-gold/15 bg-brand-beige/10">
                <MapPin className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif text-base text-brand-green font-bold">Studio & Service Areas</h4>
                  <p className="font-sans text-xs text-brand-charcoal mt-1.5 leading-relaxed">
                    <span className="font-semibold text-brand-charcoal">Studio:</span> Pune, Maharashtra
                  </p>
                  <p className="font-sans text-xs text-brand-charcoal mt-2 leading-relaxed">
                    <span className="font-semibold text-brand-charcoal">We serve brides across:</span> entire Pune, PCMC (Pimpri-Chinchwad), Talegaon Dabhade, Hinjewadi, Wakad, Baner, Chakan, Nigdi, Kothrud, Koregaon Park, and all nearby wedding locations.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-5 rounded border border-brand-gold/15 bg-brand-beige/10">
                <Phone className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-base text-brand-green font-bold">Studio Contact</h4>
                  <p className="font-sans text-xs text-brand-charcoal mt-1">
                    <a href="tel:+917050500350" className="font-semibold hover:underline">Call Studio</a>
                    {' '}or use WhatsApp to reach the studio.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-5 rounded border border-brand-gold/15 bg-brand-beige/10">
                <Mail className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-base text-brand-green font-bold">Inquiries & Support</h4>
                  <p className="font-sans text-xs text-brand-charcoal mt-1">
                    <a href="mailto:pradnyakadam8027@gmail.com" className="hover:underline">pradnyakadam8027@gmail.com</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-5 rounded border border-brand-gold/15 bg-brand-beige/10">
                <MessageSquare className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-base text-brand-green font-bold">WhatsApp Booking</h4>
                  <p className="font-sans text-xs text-brand-charcoal mt-1 leading-relaxed">
                    Fastest for date checks, package questions, and consultation confirmations.
                  </p>
                  <a
                    href="https://wa.me/917050500350?text=Hi%20Pradnya%20Studio%2C%20I%20would%20like%20to%20book%20a%20bridal%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex mt-3 text-xs font-semibold tracking-widest uppercase text-brand-green hover:text-brand-gold-dark transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-5 rounded border border-brand-gold/15 bg-brand-beige/10">
                <Clock className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-base text-brand-green font-bold">Working Hours</h4>
                  <p className="font-sans text-xs text-brand-charcoal mt-1">
                    Monday to Sunday: 9:00 AM – 7:00 PM <br />
                    (Consultations by pre-scheduled appointments only)
                  </p>
                </div>
              </div>

            </div>

            {/* Google Map Embed */}
            <div className="rounded overflow-hidden border border-brand-gold/20 shadow-md aspect-[4/3] sm:aspect-[16/10]">
              <iframe
                title="Pradnya Bridal Makeup Studio Google Map"
                src="https://maps.google.com/maps?q=Pune%2C%20Maharashtra&output=embed"
                className="w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy"
              />
            </div>

          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <GlassCard className="bg-brand-beige/20 border border-brand-gold/20 p-8 text-left">
              
              {submitted ? (
                <div className="text-center py-12 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-brand-green text-brand-gold flex items-center justify-center mb-6 shadow-md border border-brand-gold/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <h3 className="font-serif text-2xl text-brand-green-dark font-bold mb-3">
                    Thank You, Bride-to-be!
                  </h3>
                  
                  <p className="font-sans text-sm text-brand-charcoal max-w-md mx-auto leading-relaxed mb-8">
                    We have successfully received your bridal inquiry. Our studio coordination team will review dates and send your next steps through WhatsApp or email within 24 hours.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => setSubmitted(false)}
                      className="border-brand-green text-brand-green"
                    >
                      Submit Another Inquiry
                    </Button>
                    <a
                      href="https://wa.me/917050500350?text=Hi%20Pradnya%20Studio%20Team%2C%20I%20just%20submitted%20my%20bridal%20intake%20form%20online%20and%20would%20love%20to%20speed%20up%20confirmation."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 py-3.5 px-6 rounded bg-brand-green text-brand-ivory uppercase text-xs tracking-widest font-semibold hover:bg-brand-green-light transition-all"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="mb-7 border-b border-brand-gold/15 pb-5">
                    <h3 className="font-serif text-2xl font-bold text-brand-green-dark">Bridal Intake Form</h3>
                    <div className="mt-5 grid grid-cols-2 gap-2" aria-label="Enquiry steps">
                      {['Your event', 'Your contact'].map((label, index) => (
                        <div key={label} className="flex items-center gap-2">
                          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-colors ${index <= formStep ? 'border-brand-green bg-brand-green text-brand-ivory' : 'border-brand-gold/35 text-brand-charcoal'}`}>{index + 1}</span>
                          <span className={`hidden text-[9px] font-semibold uppercase tracking-wider sm:block ${index === formStep ? 'text-brand-green-dark' : 'text-brand-charcoal/70'}`}>{label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 h-1 overflow-hidden rounded-full bg-brand-gold/15">
                      <div className="h-full rounded-full bg-brand-gold transition-all duration-500" style={{ width: `${((formStep + 1) / 2) * 100}%` }} />
                    </div>
                  </div>

                  {formStep === 0 && <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <Input label="Select Event Type" as="select" options={eventOptions} {...register('eventType')} />
                      <Input label="Event Date" type="date" min={today} error={errors.eventDate?.message} {...register('eventDate', { required: 'Please specify the event date', validate: (value) => value >= today || 'Choose today or a future date' })} />
                    </div>
                    <fieldset>
                      <legend className="mb-3 font-sans text-xs font-semibold uppercase tracking-wider text-brand-green/80">Services you are interested in</legend>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {serviceOptions.map((service) => {
                          const checked = selectedServices.includes(service);
                          return <motion.label key={service} whileTap={{ scale: 0.97 }} className={`flex cursor-pointer items-center gap-3 rounded border p-3 text-xs transition-colors focus-within:ring-2 focus-within:ring-brand-gold/50 ${checked ? 'border-brand-gold bg-brand-gold/10 text-brand-green-dark' : 'border-brand-gold/20 bg-brand-ivory text-brand-charcoal hover:border-brand-gold/50'}`}>
                            <input type="checkbox" value={service} className="sr-only" {...register('serviceInterests')} />
                            <motion.span animate={{ scale: checked ? 1 : 0.82, rotate: checked ? 0 : -12 }} transition={{ type: 'spring', stiffness: 500, damping: 24 }} className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${checked ? 'border-brand-green bg-brand-green text-brand-ivory' : 'border-brand-gold/45 bg-white text-transparent'}`}><Check className="h-3.5 w-3.5" /></motion.span>
                            <span>{service}</span>
                          </motion.label>;
                        })}
                      </div>
                    </fieldset>
                  </div>}

                  {formStep === 1 && <div className="space-y-6">
                    <p className="font-sans text-sm text-brand-charcoal">How can we reach you about your date and look?</p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                      <Input label="Full Name" error={errors.name?.message} {...register('name', { required: 'Full name is required' })} />
                      <Input label="Phone / WhatsApp Number" type="tel" error={errors.phone?.message} {...register('phone', { required: 'Phone number is required', minLength: { value: 10, message: 'Phone must be at least 10 digits' } })} />
                    </div>
                  </div>}

                  {formStep === 1 && <div className="space-y-6">
                    <div className="rounded border border-brand-gold/20 bg-brand-ivory p-4 text-xs text-brand-charcoal">
                      <p><strong className="text-brand-green-dark">Event:</strong> {selectedEventType} · {selectedEventDate}</p>
                      <p className="mt-1"><strong className="text-brand-green-dark">Services:</strong> {selectedServices.length ? selectedServices.join(', ') : 'To be discussed'}</p>
                    </div>
                    <Input label="Special Design Requests or Notes" as="textarea" placeholder={MEHENDI_ENABLED ? 'Describe your design inspirations, doli portrait requirements, or makeup concerns...' : 'Tell us about your preferred makeup style, outfit, skin concerns, or event timings...'} error={errors.message?.message} {...register('message')} />
                  </div>}

                  <div className="flex items-center justify-between gap-3 border-t border-brand-gold/15 pt-5">
                    <Button type="button" variant="outline" onClick={() => setFormStep((current) => Math.max(0, current - 1))} disabled={formStep === 0} className="gap-1"><ChevronLeft className="h-4 w-4" /> Back</Button>
                    {formStep < 1 ? (
                      <Button type="button" onClick={() => void goToNextStep()} className="gap-1">Continue <ChevronRight className="h-4 w-4" /></Button>
                    ) : (
                      <Button type="submit" variant="primary" specular className="min-w-48 justify-center py-4" loading={addInquiryMutation.isPending}>Submit Booking Inquiry</Button>
                    )}
                  </div>
                </form>
              )}

            </GlassCard>
          </div>

        </div>

      </div>
    </div>
  );
};
export default Contact;
