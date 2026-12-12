import Nav from '@/components/Nav';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="container mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-bold">Privacy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: December 12, 2026</p>
        <div className="mt-8 space-y-8 leading-relaxed text-muted-foreground">
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Information we collect</h2><p>We use information you provide, such as your account details, profile, class and event bookings, practice activity, and community contributions, to operate Raag Connect.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Practice and recordings</h2><p>Practice recordings are private by default. Sharing with a teacher is your choice. Community participation is optional, and Raag Circles do not display public learner profiles or contact details.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Bookings and payments</h2><p>Booking details are shared with the relevant organizer or teacher so they can provide the service. Card payments are processed by the payment provider; Raag Connect does not store your full card number.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Your choices</h2><p>You can stop community participation, manage sharing, and contact us about accessing or deleting your account information. Some transaction records may need to be retained for security, fraud prevention, or legal obligations.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Contact</h2><p>For privacy questions or requests, email <a className="text-primary hover:underline" href="mailto:contact@raagconnect.com">contact@raagconnect.com</a>.</p></section>
        </div>
      </main>
    </div>
  );
}
