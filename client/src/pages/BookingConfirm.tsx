import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Check, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function BookingConfirm() {
  const [, params] = useLocation();
  const [status, setStatus] = useState<'loading' | 'success' | 'failed'>('loading');
  const [booking, setBooking] = useState<any>(null);

  const verifyPaymentMutation = trpc.payments.verifyPayment.useMutation();

  useEffect(() => {
    // Get payment reference from URL query params
    const urlParams = new URLSearchParams(window.location.search);
    const reference = urlParams.get('reference');

    if (reference) {
      verifyPayment(reference);
    } else {
      setStatus('failed');
    }
  }, []);

  const verifyPayment = async (reference: string) => {
    try {
      const result = await verifyPaymentMutation.mutateAsync({ reference });
      
      if (result.status === 'success') {
        setStatus('success');
        // Fetch booking details
        const bookingData = await trpc.bookings.getBookingById.useQuery({
          bookingId: result.bookingId,
        });
        setBooking(bookingData);
      } else {
        setStatus('failed');
      }
    } catch (error) {
      setStatus('failed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation variant="dark" />
      
      <main className="flex-grow flex items-center justify-center p-8 bg-gray-50">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-12 text-center">
          {status === 'loading' && (
            <div className="space-y-6">
              <Loader2 className="w-16 h-16 animate-spin mx-auto text-primary" />
              <h2 className="text-2xl font-bold">Verifying Payment...</h2>
              <p className="text-gray-600">Please wait while we confirm your booking.</p>
            </div>
          )}

          {status === 'success' && (
            <div className="space-y-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Booking Confirmed!</h2>
              <p className="text-lg text-gray-600">
                Thank you for your booking. We've sent a confirmation email with all the details.
              </p>
              
              {booking && (
                <div className="bg-gray-50 rounded-lg p-6 text-left space-y-3">
                  <h3 className="font-semibold text-lg mb-4">Booking Details</h3>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service:</span>
                    <span className="font-medium">{booking.packageName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{booking.appointmentDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium">{booking.appointmentTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{booking.duration}</span>
                  </div>
                  <div className="flex justify-between border-t pt-3 mt-3">
                    <span className="text-gray-600">Amount Paid:</span>
                    <span className="font-bold text-green-600">
                      {booking.currency === 'GHS' ? '₵' : '$'}{booking.amountPaid.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-4 justify-center mt-8">
                <Button onClick={() => window.location.href = '/'} variant="outline">
                  Back to Home
                </Button>
                <Button onClick={() => window.location.href = '/services'}>
                  Browse Services
                </Button>
              </div>
            </div>
          )}

          {status === 'failed' && (
            <div className="space-y-6">
              <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
                <X className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Payment Failed</h2>
              <p className="text-lg text-gray-600">
                We couldn't verify your payment. Please try again or contact support.
              </p>
              
              <div className="flex gap-4 justify-center mt-8">
                <Button onClick={() => window.location.href = '/'} variant="outline">
                  Back to Home
                </Button>
                <Button onClick={() => window.location.href = '/services'}>
                  Try Again
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
