import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { getAdminToken } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Calendar, Clock, Mail, Phone, User, DollarSign, FileText, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import AdminLayout from '@/components/admin/AdminLayout';

export default function AdminBookings() {
  const [, setLocation] = useLocation();
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setLocation('/admin');
    }
  }, [setLocation]);

  const { data: bookings, isLoading, refetch } = trpc.bookings.getAllBookings.useQuery();

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; icon: any }> = {
      confirmed: { variant: 'default', icon: CheckCircle },
      pending: { variant: 'secondary', icon: AlertCircle },
      cancelled: { variant: 'destructive', icon: XCircle },
      completed: { variant: 'outline', icon: CheckCircle },
    };

    const config = variants[status] || variants.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center gap-1 w-fit">
        <Icon className="w-3 h-3" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getPaymentBadge = (status: string) => {
    const variants: Record<string, any> = {
      paid: 'default',
      pending: 'secondary',
      failed: 'destructive',
      refunded: 'outline',
    };

    return (
      <Badge variant={variants[status] || 'secondary'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const filteredBookings = bookings?.filter((booking: any) => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const stats = {
    total: bookings?.length || 0,
    confirmed: bookings?.filter((b: any) => b.status === 'confirmed').length || 0,
    pending: bookings?.filter((b: any) => b.status === 'pending').length || 0,
    cancelled: bookings?.filter((b: any) => b.status === 'cancelled').length || 0,
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Bookings Management</h1>
          <p className="text-muted-foreground mt-2">
            View and manage all production service bookings
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Bookings</CardDescription>
              <CardTitle className="text-3xl">{stats.total}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Confirmed</CardDescription>
              <CardTitle className="text-3xl text-green-600">{stats.confirmed}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Pending</CardDescription>
              <CardTitle className="text-3xl text-yellow-600">{stats.pending}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Cancelled</CardDescription>
              <CardTitle className="text-3xl text-red-600">{stats.cancelled}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Filters */}
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
            <TabsTrigger value="confirmed">Confirmed ({stats.confirmed})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled ({stats.cancelled})</TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  {filter === 'all' ? 'All Bookings' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Bookings`}
                </CardTitle>
                <CardDescription>
                  {filteredBookings?.length || 0} booking(s) found
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="text-center py-8 text-muted-foreground">
                    Loading bookings...
                  </div>
                ) : filteredBookings && filteredBookings.length > 0 ? (
                  <div className="space-y-4">
                    {filteredBookings.map((booking: any) => (
                      <Card key={booking.id} className="border-l-4 border-l-primary">
                        <CardContent className="pt-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Column 1: Service Info */}
                            <div className="space-y-3">
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Service</p>
                                <p className="font-semibold">{booking.packageName}</p>
                                <Badge variant="outline" className="mt-1">
                                  {booking.serviceType}
                                </Badge>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Date & Time</p>
                                <div className="flex items-center gap-2 text-sm">
                                  <Calendar className="w-4 h-4 text-muted-foreground" />
                                  {booking.appointmentDate}
                                </div>
                                <div className="flex items-center gap-2 text-sm mt-1">
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                  {booking.appointmentTime} ({booking.duration})
                                </div>
                              </div>
                            </div>

                            {/* Column 2: Customer Info */}
                            <div className="space-y-3">
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Customer</p>
                                <div className="flex items-center gap-2 text-sm">
                                  <User className="w-4 h-4 text-muted-foreground" />
                                  {booking.customerName}
                                </div>
                                <div className="flex items-center gap-2 text-sm mt-1">
                                  <Mail className="w-4 h-4 text-muted-foreground" />
                                  {booking.customerEmail}
                                </div>
                                {booking.customerPhone && (
                                  <div className="flex items-center gap-2 text-sm mt-1">
                                    <Phone className="w-4 h-4 text-muted-foreground" />
                                    {booking.customerPhone}
                                  </div>
                                )}
                              </div>
                              {booking.notes && (
                                <div>
                                  <p className="text-sm text-muted-foreground mb-1">Notes</p>
                                  <p className="text-sm">{booking.notes}</p>
                                </div>
                              )}
                            </div>

                            {/* Column 3: Payment & Status */}
                            <div className="space-y-3">
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Payment</p>
                                <div className="flex items-center gap-2 text-lg font-bold text-primary">
                                  <DollarSign className="w-5 h-5" />
                                  {booking.currency} {booking.amountPaid.toLocaleString()}
                                </div>
                                <div className="mt-2 space-y-1">
                                  {getPaymentBadge(booking.paymentStatus)}
                                  {booking.paymentReference && (
                                    <p className="text-xs text-muted-foreground">
                                      Ref: {booking.paymentReference}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Status</p>
                                {getStatusBadge(booking.status)}
                                {booking.confirmedAt && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    Confirmed: {format(new Date(booking.confirmedAt), 'PPp')}
                                  </p>
                                )}
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">
                                  Booking ID: #{booking.id}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Created: {format(new Date(booking.createdAt), 'PPp')}
                                </p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No bookings found</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
