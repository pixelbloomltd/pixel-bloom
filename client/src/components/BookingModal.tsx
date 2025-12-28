import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar as CalendarIcon, Clock, Check, ArrowRight, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { usePaystackPayment } from "react-paystack";
import { ProductionPackage } from "@/lib/productionData";
import { trpc } from "@/lib/trpc";
import { format } from "date-fns";
import { useExchangeRate } from "@/hooks/useExchangeRate";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: ProductionPackage | null;
}

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
];

export default function BookingModal({ isOpen, onClose, selectedPackage }: BookingModalProps) {
  const [step, setStep] = useState<"date" | "details" | "confirmation">("date");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const { convertToUSD } = useExchangeRate();

  const handleDateSelect = (newDate: Date | undefined) => {
    setDate(newDate);
    setTime(null); // Reset time when date changes
  };

  const handleTimeSelect = (slot: string) => {
    setTime(slot);
  };

  const handleNextStep = () => {
    if (step === "date" && date && time) {
      setStep("details");
    }
  };

  const createBookingMutation = trpc.bookings.createBooking.useMutation();
  const initializePaymentMutation = trpc.payments.initializePayment.useMutation();
  const { data: paystackConfig } = trpc.payments.getPublicKey.useQuery();

  const config = {
    reference: (new Date()).getTime().toString(),
    email: email,
    amount: selectedPackage ? selectedPackage.price * 100 : 0, // Paystack expects amount in kobo
    publicKey: paystackConfig?.publicKey || "pk_test_placeholder",
    currency: "GHS",
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = (reference: any) => {
    setIsSubmitting(false);
    setStep("confirmation");
    toast.success("Payment successful! Booking confirmed.");
    
    // Simulate sending confirmation emails
    console.log("Sending confirmation email to client:", email);
    console.log("Sending notification to admin: admin@pixelbloom.com");
  };

  const onClosePayment = () => {
    setIsSubmitting(false);
    toast.error("Payment cancelled.");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Create booking in database
      const booking = await createBookingMutation.mutateAsync({
        packageId: selectedPackage.id.toString(),
        packageName: selectedPackage.name,
        serviceType: selectedPackage.category.toLowerCase(),
        appointmentDate: date ? format(date, 'yyyy-MM-dd') : '',
        appointmentTime: time || '',
        duration: selectedPackage.duration,
        priceGHS: selectedPackage.price,
        priceUSD: Math.round(convertToUSD(selectedPackage.price)),
        currency: 'GHS',
        amountPaid: selectedPackage.price,
        customerName: `${firstName} ${lastName}`,
        customerEmail: email,
        customerPhone: phone,
      });

      // Initialize Paystack payment
      const payment = await initializePaymentMutation.mutateAsync({
        bookingId: booking.id,
        email: email,
        amount: selectedPackage.price * 100, // Convert to kobo
        currency: 'GHS',
      });

      // Redirect to Paystack
      window.location.href = payment.authorizationUrl;
    } catch (error: any) {
      toast.error('Booking failed: ' + error.message);
      setIsSubmitting(false);
    }
  };

  const resetModal = () => {
    setStep("date");
    setDate(new Date());
    setTime(null);
    onClose();
  };

  if (!selectedPackage) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && resetModal()}>
      <DialogContent className="sm:max-w-[900px] p-0 overflow-hidden bg-white rounded-3xl border-none shadow-2xl">
        <div className="flex flex-col md:flex-row h-[600px]">
          
          {/* Sidebar - Package Summary */}
          <div className="w-full md:w-1/3 bg-[#2D1B2A] p-8 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-2">Selected Package</h3>
              <h2 className="text-2xl font-display font-bold mb-4">{selectedPackage.name}</h2>
              <div className="text-3xl font-bold mb-6">
                {selectedPackage.currency}{selectedPackage.price}
              </div>
              <div className="space-y-4">
                <div className="flex items-center text-white/80">
                  <Clock className="w-5 h-5 mr-3" />
                  <span>{selectedPackage.duration}</span>
                </div>
                <div className="flex items-center text-white/80">
                  <CalendarIcon className="w-5 h-5 mr-3" />
                  <span>{date ? date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) : "Select Date"}</span>
                </div>
                {time && (
                  <div className="flex items-center text-white/80">
                    <Clock className="w-5 h-5 mr-3" />
                    <span>{time}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="text-xs text-white/40 mt-8">
              * A 50% deposit is required to secure your booking.
            </div>
          </div>

          {/* Main Content Area */}
          <div className="w-full md:w-2/3 p-8 md:p-10 overflow-y-auto relative">
            <button 
              onClick={resetModal}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            <AnimatePresence mode="wait">
              {step === "date" && (
                <motion.div
                  key="date"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Select a Date & Time</h2>
                  
                  <div className="flex flex-col md:flex-row gap-8 flex-grow">
                    <div className="flex-1">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleDateSelect}
                        className="rounded-md border shadow-sm p-4"
                        disabled={(date) => date < new Date()}
                      />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-500 mb-4">Available Slots</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => handleTimeSelect(slot)}
                            className={`py-2 px-3 text-sm rounded-lg border transition-all ${
                              time === slot 
                                ? "bg-[#2D1B2A] text-white border-[#2D1B2A]" 
                                : "bg-white text-gray-700 border-gray-200 hover:border-[#2D1B2A]"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <Button 
                      onClick={handleNextStep} 
                      disabled={!date || !time}
                      size="lg"
                      className="bg-[#2D1B2A] text-white hover:bg-black"
                    >
                      Continue <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === "details" && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Details</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6 flex-grow">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input 
                          id="firstName" 
                          required 
                          placeholder="Jane" 
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input 
                          id="lastName" 
                          required 
                          placeholder="Doe" 
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        required 
                        placeholder="jane@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        required 
                        placeholder="+233 55 000 0000" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Project Notes (Optional)</Label>
                      <Input id="notes" placeholder="Tell us about your vision..." />
                    </div>

                    <div className="pt-4 flex justify-between items-center">
                      <Button 
                        type="button" 
                        variant="ghost" 
                        onClick={() => setStep("date")}
                      >
                        Back
                      </Button>
                      <Button 
                        type="submit" 
                        size="lg"
                        disabled={isSubmitting}
                        className="bg-[#2D1B2A] text-white hover:bg-black"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
                          </>
                        ) : (
                          `Pay ${selectedPackage.currency}${selectedPackage.price}`
                        )}
                      </Button>
                    </div>
                  </form>
                </motion.div>
              )}

              {step === "confirmation" && (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <Check className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
                  <p className="text-gray-600 max-w-md mb-8">
                    We've sent a confirmation email to you with all the details. We look forward to working with you!
                  </p>
                  <Button 
                    onClick={resetModal}
                    size="lg"
                    className="bg-[#2D1B2A] text-white hover:bg-black"
                  >
                    Done
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
