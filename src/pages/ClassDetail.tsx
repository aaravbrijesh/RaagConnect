import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { idColumn } from '@/lib/slug';
import Seo from '@/components/Seo';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useUserRoles } from '@/hooks/useUserRoles';
import { useOrganizerPayments } from '@/hooks/useOrganizerPayments';
import Nav from '@/components/Nav';
import AddToCalendar from '@/components/AddToCalendar';
import ClassCalendarView, { TimeSlot } from '@/components/ClassCalendarView';
import ClassAnnouncements from '@/components/ClassAnnouncements';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { format, addDays } from 'date-fns';
import {
  ArrowLeft, MapPin, DollarSign, Users, Clock,
  Globe, User as UserIcon, Check, Mail, Pencil, Trash2
} from 'lucide-react';
import { Loader2 } from 'lucide-react';
import { isCompleteClassListing } from '@/lib/publicDirectory';

interface AvailabilitySlot {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  slot_duration_minutes: number;
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function formatTime12h(time24: string) {
  const [h, m] = time24.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

export default function ClassDetail() {
  const { id } = useParams<{ id: string }>();
  const [classId, setClassId] = useState<string>('');
  const { user } = useAuth();
  const { isAdmin } = useUserRoles(user?.id);
  const navigate = useNavigate();
  const [cls, setCls] = useState<any>(null);
  const [teacherName, setTeacherName] = useState('');
  const [availability, setAvailability] = useState<AvailabilitySlot[]>([]);
  const [existingBookings, setExistingBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingNotes, setBookingNotes] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [booking, setBooking] = useState(false);
  const { chargesEnabled: teacherAcceptsCards } = useOrganizerPayments(cls?.user_id);
  const [booked, setBooked] = useState(false);
  const [bookedEvent, setBookedEvent] = useState<{ title: string; startDate: Date; endDate: Date; location?: string } | null>(null);

  useEffect(() => {
    if (id) fetchClass();
  }, [id]);

  const fetchClass = async () => {
    try {
      const { data: classData, error } = await supabase
        .from('classes')
        .select('id, slug, user_id, title, description, genre, skill_level, class_type, class_mode, location_name, location_lat, location_lng, price, max_capacity, contact_info, image_url, recurring_schedule, schedule_details, group_schedule_day, group_schedule_time, group_schedule_end_time, created_at, updated_at')
        .eq(idColumn(id), id!)
        .single();
      if (error) throw error;
      setClassId(classData.id);

      const [{ data: availData }, { data: bookingsData }] = await Promise.all([
        supabase.from('class_availability').select('*').eq('class_id', classData.id).order('day_of_week'),
        supabase.from('class_bookings').select('*').eq('class_id', classData.id).gte('booking_date', new Date().toISOString().split('T')[0]),
      ]);
      setCls(classData);
      setAvailability(availData || []);
      setExistingBookings(bookingsData || []);

      const { data: teacherNames, error: teacherNamesError } = await supabase
        .rpc('get_public_teacher_names', { _teacher_ids: [classData.user_id] });
      if (teacherNamesError) throw teacherNamesError;
      setTeacherName(teacherNames[0]?.full_name || '');

      if (user) {
        setBookingEmail(user.email || '');
        const { data: myProfile } = await supabase.from('profiles').select('full_name').eq('user_id', user.id).maybeSingle();
        if (myProfile?.full_name) setBookingName(myProfile.full_name);
      }
    } catch (err: any) {
      toast.error('Failed to load class');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async () => {
    if (!user) { toast.error('Please sign in to book'); return; }
    if (!selectedSlot || !bookingName.trim() || !bookingEmail.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setBooking(true);
    try {
      const bookings: any[] = [];
      const dateStr = format(selectedSlot.date, 'yyyy-MM-dd');

      // Create the primary booking
      bookings.push({
        class_id: classId,
        availability_id: selectedSlot.availability_id === 'ical' ? null : selectedSlot.availability_id,
        user_id: user.id,
        student_name: bookingName.trim(),
        student_email: bookingEmail.trim(),
        booking_date: dateStr,
        start_time: selectedSlot.start_time,
        end_time: selectedSlot.end_time,
        notes: bookingNotes.trim() || null,
        is_recurring: isRecurring,
      });

      // If recurring, book the same slot for the next 3 weeks (4 weeks total)
      if (isRecurring) {
        for (let w = 1; w <= 3; w++) {
          const recurDate = addDays(selectedSlot.date, w * 7);
          bookings.push({
            class_id: classId,
            availability_id: selectedSlot.availability_id === 'ical' ? null : selectedSlot.availability_id,
            user_id: user.id,
            student_name: bookingName.trim(),
            student_email: bookingEmail.trim(),
            booking_date: format(recurDate, 'yyyy-MM-dd'),
            start_time: selectedSlot.start_time,
            end_time: selectedSlot.end_time,
            notes: bookingNotes.trim() || null,
            is_recurring: true,
          });
        }
      }

      const isPaidClass = (cls.price_cents ?? (cls.price != null ? Math.round(Number(cls.price) * 100) : 0)) > 0;
      const bookingStatus = isPaidClass ? 'pending' : 'confirmed';
      const { data: inserted, error } = await supabase
        .from('class_bookings')
        .insert(bookings.map((b) => ({ ...b, status: bookingStatus })))
        .select('id');
      if (error) throw error;

      // Paid class with card payments enabled: send the student to Stripe Checkout.
      const priceCents = cls.price_cents ?? (cls.price != null ? Math.round(Number(cls.price) * 100) : 0);
      if (teacherAcceptsCards && priceCents > 0) {
        const { data: checkout, error: checkoutError } = await supabase.functions.invoke('create-checkout-session', {
          body: {
            kind: 'class',
            id: classId,
            quantity: bookings.length,
            class_booking_ids: (inserted || []).map((b: { id: string }) => b.id),
            origin: window.location.origin,
          },
        });
        if (checkoutError) throw checkoutError;
        if (checkout?.error) throw new Error(typeof checkout.error === 'string' ? checkout.error : 'Checkout unavailable');
        window.location.href = checkout.url;
        return;
      }


      const [sH, sM] = selectedSlot.start_time.split(':').map(Number);
      const [eH, eM] = selectedSlot.end_time.split(':').map(Number);
      const startDate = new Date(selectedSlot.date);
      startDate.setHours(sH, sM, 0);
      const endDate = new Date(selectedSlot.date);
      endDate.setHours(eH, eM, 0);

      setBookedEvent({
        title: `${cls.title} with ${teacherName}`,
        startDate,
        endDate,
        location: cls.location_name || undefined,
      });
      setBooked(true);
      toast.success(isRecurring ? 'Booked for 4 weeks!' : 'Session booked successfully!');
    } catch (err: any) {
      toast.error('Booking failed: ' + err.message);
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Nav />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!cls) {
    return (
      <div className="min-h-screen">
        <Nav />
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">Class not found</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate('/classes')}>Back to Classes</Button>
        </div>
      </div>
    );
  }

  const isOwner = user?.id === cls.user_id;
  const canManage = isOwner || isAdmin;
  const classMode = (cls as any).class_mode || '1-on-1';
  const isGroupClass = classMode === 'group';

  const handleDelete = async () => {
    try {
      await supabase.from('class_availability').delete().eq('class_id', classId);
      await supabase.from('class_bookings').delete().eq('class_id', classId);
      await supabase.from('class_announcements').delete().eq('class_id', classId);
      await supabase.from('class_private_settings').delete().eq('class_id', classId);
      const { error } = await supabase.from('classes').delete().eq('id', classId);
      if (error) throw error;
      toast.success('Class deleted');
      navigate('/classes');
    } catch (err: any) {
      toast.error('Failed to delete: ' + err.message);
    }
  };

  if (!canManage && !isCompleteClassListing({ teacher_name: teacherName, description: cls.description })) {
    return (
      <div className="min-h-screen bg-background">
        <Nav />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-semibold">This class listing is not available yet</h1>
          <p className="mt-2 text-muted-foreground">We publish classes after a teacher name and bio have been added.</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate('/classes')}>Back to Classes</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <Seo
        title={`${cls.title}${teacherName ? ` with ${teacherName}` : ''} — Raag Connect`}
        description={`${cls.genre ? `${cls.genre} class` : 'Indian classical music class'}${cls.skill_level ? ` for ${cls.skill_level} level` : ''}${cls.location_name ? ` in ${cls.location_name}` : ''}. ${(cls.description || '').slice(0, 100)}`.slice(0, 160)}
        path={`/classes/${cls.slug || cls.id}`}
        image={cls.image_url || undefined}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: cls.title,
          description: cls.description || cls.title,
          url: `https://raagconnect.com/classes/${cls.slug || cls.id}`,
          provider: teacherName ? { '@type': 'Person', name: teacherName } : undefined,
          offers: cls.price ? { '@type': 'Offer', price: cls.price, priceCurrency: 'USD' } : { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
        }}
      />
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground" onClick={() => navigate('/classes')}>
            <ArrowLeft className="h-4 w-4" /> Back to Classes
          </Button>
          {canManage && (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-1.5" onClick={() => navigate(`/classes/create?edit=${classId}`)}>
                <Pencil className="h-3.5 w-3.5" /> Edit Class
              </Button>
              {canManage && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm" className="gap-1.5">
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete this class?</AlertDialogTitle>
                      <AlertDialogDescription>This will permanently remove the class, its availability slots, bookings, and announcements.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>
          )}
        </div>

        {/* Teacher Header */}
        <div className="border-b border-border pb-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <UserIcon className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">{teacherName}</p>
              <h1 className="text-2xl font-bold text-foreground leading-tight">{cls.title}</h1>
              <Button asChild variant="outline" className="mt-3"><Link to={`/class-hub/${cls.id}`}>Homework & practice workspace</Link></Button>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                {cls.price != null && (
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-3.5 w-3.5" />
                    ${cls.price}/session
                  </span>
                )}
                <Badge variant="secondary" className="text-xs font-normal">{cls.genre}</Badge>
                <Badge variant="outline" className="text-xs font-normal capitalize">{cls.skill_level}</Badge>
                <Badge variant={isGroupClass ? 'default' : 'outline'} className="text-xs font-normal">
                  {isGroupClass ? 'Group' : '1-on-1'}
                </Badge>
                <span className="flex items-center gap-1 capitalize">
                  {cls.class_type === 'online' ? <Globe className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
                  {cls.class_type}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        {booked && bookedEvent ? (
          <Card className="max-w-lg mx-auto">
            <CardContent className="pt-8 pb-8 text-center space-y-5">
              <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Check className="h-7 w-7 text-primary" />
              </div>
              <div>
                <p className="text-xl font-semibold text-foreground">You're booked!</p>
                <p className="text-sm text-muted-foreground mt-2">
                  {format(bookedEvent.startDate, 'EEEE, MMMM d')} at {format(bookedEvent.startDate, 'h:mm a')}
                </p>
                <p className="text-sm text-muted-foreground">
                  {cls.title} with {teacherName}
                </p>
                {isRecurring && (
                  <p className="text-xs text-primary mt-1">Recurring weekly for 4 weeks</p>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <AddToCalendar event={bookedEvent} variant="default" size="default" className="w-full" />
                <Button variant="ghost" size="sm" onClick={() => { setBooked(false); setSelectedSlot(null); setIsRecurring(false); fetchClass(); }}>
                  Book another session
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : isGroupClass ? (
          /* Group Class View */
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Class Schedule</h3>
                  {(cls as any).group_schedule_day != null && (cls as any).group_schedule_time ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/5 border border-primary/10">
                        <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">
                            Every {DAYS[(cls as any).group_schedule_day]}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatTime12h((cls as any).group_schedule_time.slice(0, 5))}
                            {(cls as any).group_schedule_end_time && ` – ${formatTime12h((cls as any).group_schedule_end_time.slice(0, 5))}`}
                          </p>
                        </div>
                      </div>
                      {cls.recurring_schedule && (
                        <p className="text-sm text-muted-foreground">{cls.recurring_schedule}</p>
                      )}
                      {!isOwner && cls.contact_info && (
                        <div className="mt-4 p-3 rounded-lg bg-muted/50 border border-border">
                          <p className="text-sm text-foreground font-medium mb-1">Interested in joining?</p>
                          <p className="text-sm text-muted-foreground">Contact: {cls.contact_info}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="py-8 text-center">
                      <Clock className="h-8 w-8 text-muted-foreground/40 mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">
                        {isOwner ? 'Set a schedule by editing this class' : 'Schedule not set yet'}
                      </p>
                      {cls.recurring_schedule && (
                        <p className="text-sm text-muted-foreground mt-2">{cls.recurring_schedule}</p>
                      )}
                    </div>
                  )}
                  {isOwner && (
                    <p className="text-xs text-muted-foreground text-center mt-4 pt-3 border-t border-border">
                      This is your group class — students see the schedule and contact you to join.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2 space-y-5">
              {/* Details */}
              <Card>
                <CardContent className="p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-foreground">About the teacher & class</h3>
                  <div className="space-y-2.5 text-sm text-muted-foreground">
                    {cls.description && <p className="whitespace-pre-wrap">{cls.description}</p>}
                    {availability[0]?.slot_duration_minutes && (
                      <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 flex-shrink-0" /><span>{availability[0].slot_duration_minutes}-minute session</span></div>
                    )}
                    {cls.location_name && (
                      <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 flex-shrink-0" /><span>{cls.location_name}</span></div>
                    )}
                    {cls.max_capacity && (
                      <div className="flex items-center gap-2"><Users className="h-3.5 w-3.5 flex-shrink-0" /><span>Max {cls.max_capacity} students</span></div>
                    )}
                    {cls.contact_info && (
                      <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 flex-shrink-0" /><span>{cls.contact_info}</span></div>
                    )}
                  </div>
                </CardContent>
              </Card>
              <ClassAnnouncements classId={classId} isOwner={isOwner} />
            </div>
          </div>
        ) : (
          /* 1-on-1 Class View */
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-6">
                  {availability.length > 0 || cls.class_mode === '1-on-1' ? (
                    <>
                      <p className="mb-4 text-sm text-muted-foreground">
                        Highlighted dates have open sessions in the next 30 days. Choose a date, then a time, and enter your details to request the booking.
                      </p>
                      <ClassCalendarView
                        classId={classId}
                        availability={availability}
                        existingBookings={existingBookings}
                        hasIcal={true}
                        onSelectSlot={isOwner ? () => {} : setSelectedSlot}
                        selectedSlot={isOwner ? null : selectedSlot}
                        readOnly={isOwner}
                      />
                      {isOwner && (
                        <p className="text-xs text-muted-foreground text-center mt-4 pt-3 border-t border-border">
                          This is your class — this is what students see.
                          {availability.length === 0 && ' Add availability slots or link your calendar to enable booking.'}
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="py-12 text-center">
                      <Clock className="h-8 w-8 text-muted-foreground/40 mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">
                        {isOwner ? 'Link your Google Calendar or add availability to enable booking' : 'No scheduling available yet'}
                      </p>
                      {!isOwner && cls.contact_info && (
                        <p className="text-xs text-primary mt-2">Contact: {cls.contact_info}</p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-5">
              {/* Booking Form */}
              {!isOwner && selectedSlot && (
                <Card>
                  <CardContent className="p-5 space-y-4">
                    {!user ? (
                      <div className="text-center space-y-3 py-2">
                        <p className="text-sm text-muted-foreground">Sign in to book this session</p>
                        <Button className="w-full" onClick={() => { toast.error('Please sign in to book a class'); navigate('/login'); }}>
                          Sign In to Book
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {format(selectedSlot.date, 'EEEE, MMMM d')}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatTime12h(selectedSlot.start_time)} – {formatTime12h(selectedSlot.end_time)}
                          </p>
                        </div>
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <Label className="text-xs font-medium">Name *</Label>
                            <Input value={bookingName} onChange={e => setBookingName(e.target.value)} placeholder="Your name" className="h-9" />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs font-medium">Email *</Label>
                            <Input type="email" value={bookingEmail} onChange={e => setBookingEmail(e.target.value)} placeholder="you@email.com" className="h-9" />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs font-medium">Notes <span className="text-muted-foreground font-normal">(optional)</span></Label>
                            <Textarea value={bookingNotes} onChange={e => setBookingNotes(e.target.value)} placeholder="Anything the teacher should know?" rows={2} className="text-sm resize-none" />
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <Checkbox
                              id="recurring"
                              checked={isRecurring}
                              onCheckedChange={(checked) => setIsRecurring(checked === true)}
                            />
                            <label htmlFor="recurring" className="text-sm text-foreground cursor-pointer">
                              Book weekly (same time, 4 weeks)
                            </label>
                          </div>
                        </div>
                        {teacherAcceptsCards && Number(cls.price) > 0 && (
                          <div className="rounded-lg bg-muted/50 p-3 text-sm flex items-center justify-between">
                            <span>
                              {isRecurring ? '4 sessions' : '1 session'} × ${Number(cls.price).toFixed(2)}
                            </span>
                            <span className="font-semibold">
                              Total ${(Number(cls.price) * (isRecurring ? 4 : 1)).toFixed(2)}
                            </span>
                          </div>
                        )}
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {teacherAcceptsCards && Number(cls.price) > 0
                            ? 'Next, you’ll continue to secure checkout. Your booking is confirmed after payment.'
                            : 'Next, you’ll see a confirmation and can add the session to your calendar.'}
                        </p>
                        <Button className="w-full" onClick={handleBook} disabled={booking}>
                          {booking ? (
                            <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> {teacherAcceptsCards && Number(cls.price) > 0 ? 'Redirecting to secure checkout…' : 'Booking…'}</>
                          ) : teacherAcceptsCards && Number(cls.price) > 0 ? (
                            `Register & Pay · $${(Number(cls.price) * (isRecurring ? 4 : 1)).toFixed(2)}`
                          ) : isRecurring ? (
                            'Book 4 Sessions'
                          ) : (
                            'Confirm Booking'
                          )}
                        </Button>
                      </>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Details */}
              <Card>
                <CardContent className="p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-foreground">About the teacher & class</h3>
                  <div className="space-y-2.5 text-sm text-muted-foreground">
                    {cls.description && <p className="whitespace-pre-wrap">{cls.description}</p>}
                    {availability[0]?.slot_duration_minutes && (
                      <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 flex-shrink-0" /><span>{availability[0].slot_duration_minutes}-minute session</span></div>
                    )}
                    {cls.location_name && (
                      <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 flex-shrink-0" /><span>{cls.location_name}</span></div>
                    )}
                    {cls.recurring_schedule && (
                      <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 flex-shrink-0" /><span>{cls.recurring_schedule}</span></div>
                    )}
                    {cls.max_capacity && (
                      <div className="flex items-center gap-2"><Users className="h-3.5 w-3.5 flex-shrink-0" /><span>Max {cls.max_capacity} students</span></div>
                    )}
                    {cls.contact_info && (
                      <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 flex-shrink-0" /><span>{cls.contact_info}</span></div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <ClassAnnouncements classId={classId} isOwner={isOwner} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
