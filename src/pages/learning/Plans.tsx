import { Link } from 'react-router-dom';
import LearningLayout from '@/components/learning/LearningLayout';
import StoreButtons from '@/components/StoreButtons';
import { Button } from '@/components/ui/button';
import { DEVICE_CERTIFICATION, DETECTOR_PRICE, LIFETIME_PRICE, PRACTICE_OFFER } from '@/lib/distribution';

const plans = [
  {
    title: 'Free',
    state: '30 days free · Full practice',
    text: 'Download free. No card or Raag Connect login is needed to start the trial; Apple or Google handles it.',
  },
  {
    title: 'Practice',
    state: `${LIFETIME_PRICE.us} in the US · ${LIFETIME_PRICE.india} in India`,
    text: 'Pay once through your app store, then practice forever. No annual fee, no renewal.',
  },
  {
    title: 'Teacher plan',
    state: 'Currently free',
    text: 'Set up classes, assign homework, follow student progress and leave timestamped feedback. Teachers can use it during the 30-day free trial. It is an extra in-app purchase later, not included in Lifetime Practice; do not pay anything now.',
  },
  {
    title: 'Detector',
    state: `${DETECTOR_PRICE.us}/month in the US · ${DETECTOR_PRICE.india}/month in India · Coming soon`,
    text: 'Separate from the one-time Practice purchase. Cancel anytime, with a fair-use limit of 200 detections per month. Try it during the 30-day trial when it launches; there is nothing to buy now.',
  },
];

export default function Plans() {
  return (
    <LearningLayout title="Simple plans. Practice forever." description={PRACTICE_OFFER}>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <section key={plan.title} className="rounded-2xl border bg-card p-6 space-y-4">
            <p className="text-sm font-semibold text-primary">{plan.state}</p>
            <h2 className="text-2xl font-semibold">{plan.title}</h2>
            <p className="text-muted-foreground">{plan.text}</p>
          </section>
        ))}
      </div>
      <section className="rounded-2xl border bg-card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Get the app</h2>
        <StoreButtons />
        <Button asChild variant="outline"><Link to="/practice">Try a short web practice</Link></Button>
        <p className="text-sm text-muted-foreground">Apple and Google track the 30-day trial and purchases through your store account. Your Raag Connect account syncs classes, homework and progress across devices, but purchases do not move between stores.</p>
      </section>
      <p className="text-sm text-muted-foreground">{DEVICE_CERTIFICATION}</p>
      <p className="text-muted-foreground">No ads in Practice or Classes. No personalised ads for children. Song lookup uses our library — when we don't know, we don't guess.</p>
    </LearningLayout>
  );
}
