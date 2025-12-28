import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, CreditCard, CheckCircle2, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { trpc } from "@/lib/trpc";

// Time slots for hourly bookings
const TIME_SLOTS = [
  "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", 
  "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
];

// Service details mapping
const SERVICE_DETAILS: Record<string, any> = {
  // Photography
  "photo-studio-rental": { name: "Photography Studio Rental", price: 300, unit: "per hour", requiresTime: true },
  "brand-personal-shoot": { name: "Brand / Personal Branding Shoot", price: 2000, unit: "", requiresTime: false },
  "product-photography": { name: "Product Photography", price: 2500, unit: "", requiresTime: false },
  "corporate-portraits": { name: "Corporate / Business Portraits", price: 1500, unit: "", requiresTime: false },
  "fashion-editorial": { name: "Fashion / Editorial Shoot", price: 3000, unit: "", requiresTime: false },
  "event-photography": { name: "Event Photography", price: 2500, unit: "", requiresTime: false },
  
  // Video
  "video-studio-rental": { name: "Video Studio Rental", price: 500, unit: "per hour", requiresTime: true },
  "brand-story-video": { name: "Brand Story Video", price: 4500, unit: "", requiresTime: false },
  "social-media-reels": { name: "Social Media Reels Package", price: 2500, unit: "", requiresTime: false },
  "product-commercial": { name: "Product Commercial Video", price: 3500, unit: "", requiresTime: false },
  "music-video": { name: "Music Video Production", price: 6500, unit: "", requiresTime: false },
  "event-video": { name: "Event Video Coverage", price: 3500, unit: "", requiresTime: false },
  
  // Music
  "music-studio-rental": { name: "Dolby Atmos Music Studio Rental", price: 1200, unit: "per hour", requiresTime: true },
  "recording-session": { name: "Recording Session (Engineer Included)", price: 1500, unit: "per hour", requiresTime: true },
  "mixing-mastering": { name: "Mixing & Mastering", price: 1800, unit: "per track", requiresTime: false },
  "jingles-brand-audio": { name: "Jingles & Brand Audio Production", price: 3500, unit: "", requiresTime: false },
  "voiceover": { name: "Voice-Over Recording", price: 800, unit: "per session", requiresTime: false },
};

export default function Booking() {
  const [, navigate] = useLocation();
  
  // Get service and category from URL params
  const params = new URLSearchParams(window.location.search);
  const serviceId = params.get("service") || "";
  const category = params.get("category") || "";
  
  const serviceDetails = SERVICE_DETAILS[serviceId];
  
  // Form state
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [hours, setHours] = useState<number>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Calculate total price
  const calculateTotal = () => {
    if (!serviceDetails) return 0;
    if (serviceDetails.requiresTime && serviceDetails.unit.includes("hour")) {
      return serviceDetails.price * hours;
    }
    return serviceDetails.price;
  };
  
  const totalPrice = calculateTotal();
  
  // Handle payment with Paystack
  const handlePayment = async () => {
    // Validation
    if (!selectedDate) {
      alert("Please select a date for your booking.");
      return;
    }
    
    if (serviceDetails?.requiresTime && !selectedTime) {
      alert("Please select a time slot for your booking.");
      return;
    }
    
    if (!name || !email || !phone) {
      alert("Please fill in all contact fields.");
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Initialize Paystack
      const handler = (window as any).PaystackPop.setup({
        key: 'pk_live_c7f6ac956a012cf2076e3c8d9a1127f2cbc1e83e',
        email: email,
        amount: totalPrice * 100, // Convert to pesewas (GHS * 100)
        currency: 'GHS',
        ref: `PIXELBLOOM-${Date.now()}`,
        metadata: {
          custom_fields: [
            {
              display_name: "Service",
              variable_name: "service",
              value: serviceDetails?.name || ""
            },
            {
              display_name: "Category",
              variable_name: "category",
              value: category
            },
            {
              display_name: "Date",
              variable_name: "date",
              value: format(selectedDate, "PPP")
            },
            {
              display_name: "Time",
              variable_name: "time",
              value: selectedTime || "N/A"
            },
            {
              display_name: "Hours",
              variable_name: "hours",
              value: serviceDetails?.requiresTime ? hours.toString() : "N/A"
            },
            {
              display_name: "Phone",
              variable_name: "phone",
              value: phone
            }
          ]
        },
        callback: function(response: any) {
          // Payment successful
          alert("Payment Successful! Your booking has been confirmed. We'll send you a confirmation email shortly.");
          
          // Save booking to database
          saveBooking(response.reference);
          
          // Redirect to confirmation page
          setTimeout(() => {
            navigate(`/booking/confirm/${response.reference}`);
          }, 2000);
        },
        onClose: function() {
          setIsProcessing(false);
          alert("Payment was cancelled. Please try again.");
        }
      });
      
      handler.openIframe();
    } catch (error) {
      console.error("Payment error:", error);
      alert("There was an error processing your payment. Please try again.");
      setIsProcessing(false);
    }
  };
  
  // Save booking to database
  const saveBooking = async (reference: string) => {
    try {
      const booking = await trpc.bookings.createBooking.mutate({
        packageId: serviceId,
        packageName: serviceDetails?.name || "",
        serviceType: category,
        appointmentDate: selectedDate?.toISOString() || "",
        appointmentTime: selectedTime || "N/A",
        duration: serviceDetails?.requiresTime ? `${hours} hour${hours > 1 ? 's' : ''}` : "N/A",
        priceGHS: totalPrice,
        priceUSD: 0,
        currency: "GHS",
        amountPaid: totalPrice,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        notes: notes || undefined,
      });
      
      // Update payment status
      await trpc.bookings.updatePaymentStatus.mutate({
        bookingId: booking.id,
        paymentReference: reference,
        paymentStatus: "paid",
      });
    } catch (error) {
      console.error("Error saving booking:", error);
    }
  };
  
  // Load Paystack script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  
  if (!serviceDetails) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navigation variant="dark" />
        <main className="flex-grow pt-32 container px-4 md:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
            <p className="text-muted-foreground mb-8">The service you're trying to book doesn't exist.</p>
            <Button onClick={() => navigate("/production-hub")}>
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Production Hub
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <Button 
                variant="ghost" 
                onClick={() => navigate("/production-hub")}
                className="mb-6"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Production Hub
              </Button>
              
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
                Book Your <span className="text-primary">Session</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                {serviceDetails.name}
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Booking Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Date Selection */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-primary" />
                        Select Date
                      </CardTitle>
                      <CardDescription>Choose your preferred date</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date()}
                        className="rounded-md border w-full"
                      />
                    </CardContent>
                  </Card>
                </motion.div>
                
                {/* Time Selection (for hourly services) */}
                {serviceDetails.requiresTime && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-primary" />
                          Select Time
                        </CardTitle>
                        <CardDescription>Choose your preferred time slot</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {TIME_SLOTS.map((time) => (
                            <Button
                              key={time}
                              variant={selectedTime === time ? "default" : "outline"}
                              onClick={() => setSelectedTime(time)}
                              className="w-full"
                            >
                              {time}
                            </Button>
                          ))}
                        </div>
                        
                        {serviceDetails.unit.includes("hour") && (
                          <div className="mt-6">
                            <Label htmlFor="hours">Number of Hours</Label>
                            <Input
                              id="hours"
                              type="number"
                              min="1"
                              max="12"
                              value={hours}
                              onChange={(e) => setHours(parseInt(e.target.value) || 1)}
                              className="mt-2"
                            />
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
                
                {/* Contact Information */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Information</CardTitle>
                      <CardDescription>We'll use this to confirm your booking</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          className="mt-2"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="mt-2"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+233 XX XXX XXXX"
                          className="mt-2"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="notes">Additional Notes (Optional)</Label>
                        <Textarea
                          id="notes"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Any special requirements or requests..."
                          className="mt-2"
                          rows={4}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
              
              {/* Booking Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="sticky top-32"
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Booking Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Service</p>
                        <p className="font-semibold">{serviceDetails.name}</p>
                      </div>
                      
                      {selectedDate && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Date</p>
                          <p className="font-semibold">{format(selectedDate, "PPP")}</p>
                        </div>
                      )}
                      
                      {selectedTime && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Time</p>
                          <p className="font-semibold">{selectedTime}</p>
                        </div>
                      )}
                      
                      {serviceDetails.requiresTime && serviceDetails.unit.includes("hour") && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Duration</p>
                          <p className="font-semibold">{hours} hour{hours > 1 ? 's' : ''}</p>
                        </div>
                      )}
                      
                      <div className="pt-4 border-t">
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-sm text-muted-foreground">Subtotal</p>
                          <p className="font-semibold">GHS {totalPrice.toLocaleString()}</p>
                        </div>
                        <div className="flex justify-between items-center text-lg font-bold">
                          <p>Total</p>
                          <p className="text-primary">GHS {totalPrice.toLocaleString()}</p>
                        </div>
                      </div>
                      
                      <Button 
                        onClick={handlePayment}
                        disabled={isProcessing}
                        className="w-full"
                        size="lg"
                      >
                        {isProcessing ? (
                          "Processing..."
                        ) : (
                          <>
                            <CreditCard className="mr-2 w-4 h-4" />
                            Pay with Paystack
                          </>
                        )}
                      </Button>
                      
                      <div className="flex items-start gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
                        <p>Secure payment powered by Paystack. Your payment information is encrypted and secure.</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
