import Nav from '@/components/Nav';

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="container mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-bold">Terms</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: December 12, 2026</p>
        <div className="mt-8 space-y-8 leading-relaxed text-muted-foreground">
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Using Raag Connect</h2><p>Use the service lawfully and respectfully. You are responsible for the accuracy of your account, listings, posts, and booking information, and for keeping your sign-in credentials secure.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Learning information</h2><p>Raag, song, and practice information is provided for education. Automated feedback is limited and does not replace guidance from a qualified teacher. Unreviewed entries must not be treated as expert-verified conclusions.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Classes, events, and payments</h2><p>Teachers and organizers are responsible for their listings, schedules, prices, and services. Booking and refund terms may depend on the relevant teacher or organizer. Contact them first about a booking, or contact us if you need help reaching them.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Content and copyright</h2><p>Only upload content you have the right to share. Raag Connect links to original music publishers and does not permit unauthorized song uploads or redistribution.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-foreground">Contact</h2><p>Questions about these terms can be sent to <a className="text-primary hover:underline" href="mailto:contact@raagconnect.com">contact@raagconnect.com</a>.</p></section>
        </div>
      </main>
    </div>
  );
}
