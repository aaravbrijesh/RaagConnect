import Seo from '@/components/Seo';
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { idColumn } from '@/lib/slug';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Ticket, Edit, ArrowLeft, Loader2, Trash2, StickyNote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useUserRoles } from '@/hooks/useUserRoles';
import Nav from '@/components/Nav';
import { formatEventTime } from '@/lib/publicDirectory';
import EventDiscussion from '@/components/EventDiscussion';
import BookingModal from '@/components/BookingModal';
import BookingManagement from '@/components/BookingManagement';
import EventSchedule from '@/components/EventSchedule';
import EventVolunteers from '@/components/EventVolunteers';
import ShareEvent from '@/components/ShareEvent';
import TransferOwnership from '@/components/TransferOwnership';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, session } = useAuth();
  const { isAdmin } = useUserRoles(user?.id);
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  useEffect(() => {
    if (id) {
      fetchEvent();
    }
  }, [id]);

  const fetchEvent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('events')
      .select('*, artists(*), event_artists(artist_id, artists(*))')
      .eq(idColumn(id), id!)
      .single();

    if (error) {
      toast.error('Failed to load event');
      console.error(error);
      navigate('/');
    } else {
      setEvent(data);
    }
    setLoading(false);
  };

  const getArtistNames = () => {
    if (!event) return 'TBA';
    if (event.event_artists && event.event_artists.length > 0) {
      return event.event_artists.map((ea: any) => ea.artists?.name).filter(Boolean).join(', ') || 'TBA';
    }
    return event.artists?.name || 'TBA';
  };

  if (loading) {
    return (
      <>
        <Nav />
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </>
    );
  }

  if (!event) {
    return (
      <>
        <Nav />
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">Event not found</p>
        </div>
      </>
    );
  }

  const isOwnerOrAdmin = user && (event.user_id === user.id || isAdmin);
  
  // Check if event is in the past
  const isPastEvent = new Date(`${event.date}T${event.time}`) < new Date();

  const eventPath = `/events/${event.slug || event.id}`;
  const eventJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: event.title,
    startDate: `${event.date}T${event.time}`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    url: `https://raagconnect.com${eventPath}`,
    ...(event.image_url || event.flyer_url ? { image: [event.image_url || event.flyer_url] } : {}),
    ...(event.location_name ? { location: { '@type': 'Place', name: event.location_name, address: event.location_name } } : {}),
    ...(getArtistNames() !== 'TBA' ? { performer: getArtistNames().split(', ').map((n: string) => ({ '@type': 'Person', name: n })) } : {}),
    ...(event.price != null ? { offers: { '@type': 'Offer', price: Number(event.price), priceCurrency: (event.currency || 'USD').toUpperCase(), url: `https://raagconnect.com${eventPath}` } } : {}),
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${event.title} — Raag Connect`}
        description={`${event.title} on ${event.date}${event.location_name ? ` at ${event.location_name}` : ''}. Indian classical music concert — details and tickets on Raag Connect.`}
        path={eventPath}
        image={event.image_url || event.flyer_url}
        jsonLd={eventJsonLd}
      />
      <Nav />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Back Button */}
          <Button
            variant="ghost"
            size="sm"
            className="mb-6 gap-2"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          {/* Event Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{event.title}</h1>
              <p className="text-lg text-muted-foreground">{getArtistNames()}</p>
            </div>
            {isOwnerOrAdmin && (
              <div className="flex flex-wrap gap-2 shrink-0">
                <ShareEvent 
                  title={event.title} 
                  url={window.location.href}
                  date={new Date(event.date).toLocaleDateString()}
                />
                <TransferOwnership
                  eventId={event.id}
                  eventTitle={event.title}
                  onTransferred={() => {
                    toast.info('You no longer have access to manage this event');
                    navigate('/events');
                  }}
                />
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => navigate(`/events/create?edit=${event.id}`)}
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="gap-2">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Event</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete "{event.title}"? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={async () => {
                          const { error } = await supabase
                            .from('events')
                            .delete()
                            .eq('id', event.id);
                          
                          if (error) {
                            toast.error('Failed to delete event');
                          } else {
                            toast.success('Event deleted successfully');
                            navigate('/');
                          }
                        }}
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </div>

          {/* Event Images */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {event.image_url && (
              <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
                <img
                  src={event.image_url}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            {event.flyer_url && (
              <div className="relative h-64 md:h-80 rounded-xl overflow-hidden border">
                <img
                  src={event.flyer_url}
                  alt={`${event.title} flyer`}
                  className="w-full h-full object-contain bg-muted/30"
                />
              </div>
            )}
          </div>

          {/* Event Details */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="md:col-span-2 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="font-medium">
                    {new Date(event.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-medium">{formatEventTime(event.time)}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-medium">{event.location_name || 'Location TBA'}</span>
                </div>

                {event.notes && (
                  <div className="flex items-start gap-3 pt-2">
                    <StickyNote className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-muted-foreground">{event.notes}</p>
                  </div>
                )}
              </div>

              {/* Event Schedule */}
              <EventSchedule eventId={event.id} canEdit={isOwnerOrAdmin || false} />

              {/* Volunteer & bring-a-dish sign-up sheet */}
              <div className="mt-8">
                <EventVolunteers eventId={event.id} canManage={!!isOwnerOrAdmin} />
              </div>
            </div>


            {/* Booking Card */}
            <div className="bg-card border rounded-xl p-6 space-y-4 h-fit">
              <div className="flex items-center gap-2">
                <Ticket className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold">
                  {event.price ? `$${event.price}` : 'Free Entry'}
                </span>
              </div>
              
              <Button
                className="w-full" 
                size="lg"
                disabled={isPastEvent}
                variant={isPastEvent ? "secondary" : "default"}
                onClick={() => {
                  if (isPastEvent) {
                    toast.info('This event has already passed');
                    return;
                  }
                  if (!user || !session) {
                    toast.error('Please sign in to book this event', {
                      action: {
                        label: 'Sign In',
                        onClick: () => navigate('/login')
                      }
                    });
                    return;
                  }
                  setBookingModalOpen(true);
                }}
              >
                {isPastEvent 
                  ? 'Event Has Passed' 
                  : event.price 
                    ? 'Book Tickets' 
                    : 'Register for Free'}
              </Button>

              {/* Share button for non-owners */}
              {!isOwnerOrAdmin && (
                <ShareEvent 
                  title={event.title} 
                  url={window.location.href}
                  date={new Date(event.date).toLocaleDateString()}
                  variant="outline"
                  size="default"
                />
              )}
            </div>
          </div>

          {/* Tabs for Announcements and Bookings */}
          <div className="border-t pt-8">
            {isOwnerOrAdmin ? (
              <Tabs defaultValue="announcements">
                <TabsList className="grid w-full max-w-md grid-cols-2">
                  <TabsTrigger value="announcements">Announcements</TabsTrigger>
                  <TabsTrigger value="bookings">Manage Bookings</TabsTrigger>
                </TabsList>
                
                <TabsContent value="announcements" className="mt-6">
                  <EventDiscussion eventId={event.id} organizerId={event.user_id} />
                </TabsContent>
                
                <TabsContent value="bookings" className="mt-6">
                  <BookingManagement 
                    eventId={event.id} 
                    eventTitle={event.title}
                    eventDate={event.date}
                    eventTime={event.time}
                    eventLocation={event.location_name}
                  />
                </TabsContent>
              </Tabs>
            ) : (
              <div>
                <h2 className="text-xl font-semibold mb-4">Announcements</h2>
                <EventDiscussion eventId={event.id} organizerId={event.user_id} />
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        event={event}
        open={bookingModalOpen}
        onOpenChange={setBookingModalOpen}
      />
    </div>
  );
}
