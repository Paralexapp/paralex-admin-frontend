import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { PiCheck, PiEnvelopeSimple, PiMapPin, PiPhone, PiShieldCheck, PiX } from 'react-icons/pi';
import useAsync from '../hooks/useAsync';
import { adminDecideLawyer } from '../api/api';
import { formatDate } from '../utils/format';
import { loadBailiff, verificationLabel, verificationTone } from '../utils/bailiffs';
import PageHeader from '../components/ui/PageHeader';
import ProfileHero from '../components/ProfileHero';
import { Card, CardHeader } from '../components/ui/Card';
import DetailList from '../components/ui/DetailList';
import DocTile from '../components/DocTile';
import PayoutAccountCard from '../components/PayoutAccountCard';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { Field, Textarea } from '../components/ui/Form';
import { EmptyState, ErrorState, Skeleton } from '../components/ui/States';

/** One process server: contact, employment and uploaded documents, with Verify / Reject. */
export default function BailiffProfile() {
  const { userId } = useParams();
  const { data: b, loading, error, reload } = useAsync(() => loadBailiff(userId), [userId]);
  const [deciding, setDeciding] = useState(null); // true = verify, false = reject/remove
  const [note, setNote] = useState('');
  const [working, setWorking] = useState(false);
  const back = { to: '/admin/process-servers', label: 'All process servers' };

  if (error) {
    return (
      <>
        <PageHeader title="Process server profile" back={back} />
        <Card><ErrorState message={error} onRetry={reload} /></Card>
      </>
    );
  }
  if (!loading && !b) {
    return (
      <>
        <PageHeader title="Process server profile" back={back} />
        <Card><EmptyState icon={PiShieldCheck} title="Process server not found" description="They may not have finished signing up." /></Card>
      </>
    );
  }

  const name = b?.name || 'Unnamed process server';
  const verified = b?.verification === 'VERIFIED';
  const rejected = b?.verification === 'REJECTED';

  const open = (approve) => {
    setDeciding(approve);
    setNote('');
  };

  const decide = async () => {
    if (deciding === false && !note.trim()) {
      toast.error('Say why, so they know what to fix.');
      return;
    }
    setWorking(true);
    try {
      await adminDecideLawyer(b.userId, deciding, note.trim());
      toast.success(deciding ? `${name} is verified and has been notified.` : `${name} was told why they weren't verified.`);
      setDeciding(null);
      reload();
    } catch (err) {
      toast.error(err.error || "We couldn't save that decision. Please try again.");
    } finally {
      setWorking(false);
    }
  };

  return (
    <>
      <PageHeader title="Process server profile" back={back} />
      <div className="space-y-6">
        <ProfileHero
          loading={loading}
          name={name}
          src={b?.photoUrl}
          subtitle="Court process server"
          badges={b && <Badge tone={verificationTone[b.verification] || 'neutral'} dot>{verificationLabel[b.verification] || b.verification}</Badge>}
          meta={[
            b?.email && { icon: PiEnvelopeSimple, text: b.email },
            b?.phone && { icon: PiPhone, text: b.phone },
            b?.state && { icon: PiMapPin, text: b.state },
          ].filter(Boolean)}
          actions={
            !loading && (
              <div className="flex flex-wrap gap-2">
                {!verified && <Button icon={PiCheck} onClick={() => open(true)}>Verify process server</Button>}
                {!rejected && (
                  <Button variant={verified ? 'danger-ghost' : 'secondary'} icon={PiX} onClick={() => open(false)}>
                    {verified ? 'Remove verification' : 'Reject'}
                  </Button>
                )}
              </div>
            )
          }
        />

        {loading ? (
          <Skeleton className="h-64 rounded-2xl" />
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Card className="lg:col-span-2">
              <CardHeader title="Documents" description="What the process server uploaded. Click to open full size." />
              <div className="grid gap-4 p-6 pt-2 sm:grid-cols-3">
                <DocTile label="Profile photo" url={b.photoUrl} />
                <DocTile label="Reference letter" url={b.referenceLetterUrl} />
                <DocTile label="CV" url={b.cvUrl} />
                {/* Only bailiffs who signed up on an older app sent an ID; the current app asks for the photo, letter and CV. */}
                {b.callToBarUrl && <DocTile label="ID or appointment letter" url={b.callToBarUrl} />}
              </div>
            </Card>
            <Card>
              <CardHeader title="Employment" />
              <div className="p-6">
                <DetailList
                  items={[
                    { label: 'Current or last job', value: b.employment, wide: true },
                    { label: 'Court registration no.', value: b.supremeCourtNumber },
                    { label: 'State', value: b.state },
                  ]}
                />
              </div>
            </Card>
            <Card>
              <CardHeader title="Verification" />
              <div className="p-6">
                <DetailList
                  items={[
                    { label: 'Status', value: verificationLabel[b.verification] || b.verification },
                    { label: 'Submitted', value: formatDate(b.submittedAt) },
                    { label: 'Decided', value: formatDate(b.verifiedAt) },
                    { label: 'Note', value: b.note, wide: true },
                  ]}
                />
              </div>
            </Card>
            <PayoutAccountCard userId={b.userId} />
          </div>
        )}
      </div>

      <Modal
        open={deciding !== null}
        onClose={() => !working && setDeciding(null)}
        title={deciding ? `Verify ${name}?` : `${verified ? 'Remove verification for' : 'Reject'} ${name}?`}
        description={
          deciding
            ? 'Check their photo, reference letter and CV first. They get a "You\'re verified" notification and can take jobs from lawyers.'
            : 'They get a notification with your reason and can fix their details and submit again.'
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeciding(null)} disabled={working}>Cancel</Button>
            <Button variant={deciding ? 'primary' : 'danger'} onClick={decide} loading={working}>
              {deciding ? 'Verify' : verified ? 'Remove verification' : 'Reject'}
            </Button>
          </>
        }
      >
        <Field label={deciding ? 'Note (optional)' : 'Reason (they will see this)'} htmlFor="bailiff-note">
          <Textarea
            id="bailiff-note"
            className="min-h-24"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={deciding ? 'e.g. Called their referee' : 'e.g. The reference letter is not signed'}
          />
        </Field>
      </Modal>
    </>
  );
}
