import { useCallback, useState } from 'react';
import { PiFileText, PiShieldCheck } from 'react-icons/pi';
import useAsync from '../hooks/useAsync';
import { formatDate, toTimestamp } from '../utils/format';
import { loadBailiffs, verificationLabel, verificationTone } from '../utils/bailiffs';
import PageHeader from '../components/ui/PageHeader';
import DataTable from '../components/ui/DataTable';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';

const TABS = [
  { value: 'PENDING', label: 'To verify' },
  { value: 'VERIFIED', label: 'Verified' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'ALL', label: 'All' },
];

const docCount = (r) => [r.photoUrl, r.referenceLetterUrl, r.cvUrl, r.callToBarUrl].filter((u) => typeof u === 'string' && /^https:/i.test(u)).length;

/** Court process servers (called bailiffs in the code). Open one to see their documents and verify them, like riders under Drivers. */
export default function Bailiffs() {
  const [tab, setTab] = useState('PENDING');
  const load = useCallback(() => loadBailiffs(tab), [tab]);
  const { data, loading, error, reload } = useAsync(load, [tab]);
  const rows = Array.isArray(data) ? data : [];

  const columns = [
    {
      key: 'name',
      header: 'Name',
      sortValue: (r) => (r.name || '').toLowerCase(),
      render: (r) => (
        <div className="flex items-center gap-3">
          <Avatar name={r.name} src={r.photoUrl} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-medium text-stone-900">{r.name || 'Unnamed'}</p>
            <p className="truncate text-xs text-stone-500">{r.email || '—'}{r.phone ? ` · ${r.phone}` : ''}</p>
          </div>
        </div>
      ),
    },
    { key: 'state', header: 'State', mobileHidden: true, render: (r) => r.state || '—' },
    {
      key: 'employment',
      header: 'Employment',
      mobileHidden: true,
      render: (r) => <span className="line-clamp-2 max-w-64 text-stone-600">{r.employment || '—'}</span>,
    },
    {
      key: 'docs',
      header: 'Documents',
      render: (r) => {
        const n = docCount(r);
        return (
          <span className={`inline-flex items-center gap-1 text-sm ${n ? 'text-stone-700' : 'text-stone-400'}`}>
            <PiFileText className="size-4" />
            {n ? `${n} uploaded` : 'None'}
          </span>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <Badge tone={verificationTone[r.verification] || 'neutral'} dot>{verificationLabel[r.verification] || r.verification || '—'}</Badge>,
    },
    {
      key: 'when',
      header: 'Submitted',
      mobileHidden: true,
      sortValue: (r) => toTimestamp(r.submittedAt),
      render: (r) => <span className="tabular text-stone-500">{formatDate(r.submittedAt) || '—'}</span>,
    },
  ];

  return (
    <>
      <PageHeader
        title="Process servers"
        description="Open a process server to check their photo, reference letter, CV and employment, then verify them."
      />

      <div className="mb-4 flex flex-wrap gap-2" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.value}
            role="tab"
            aria-selected={tab === t.value}
            onClick={() => setTab(t.value)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${tab === t.value ? 'bg-brand-900 text-white' : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        loading={loading}
        error={error}
        onRetry={reload}
        getRowKey={(r) => r.userId}
        rowHref={(r) => `/admin/process-server/${encodeURIComponent(r.userId)}`}
        searchText={(r) => `${r.name || ''} ${r.email || ''} ${r.phone || ''} ${r.state || ''}`}
        searchPlaceholder="Search by name, email, phone or state"
        initialSort={{ key: 'when', dir: 'desc' }}
        empty={{
          icon: PiShieldCheck,
          title: tab === 'PENDING' ? 'Nobody waiting' : 'No process servers here',
          description: tab === 'PENDING' ? 'New process servers appear here when they submit their documents.' : '',
        }}
      />
    </>
  );
}
