import { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';

export type DashboardDateRange = 'today' | '7d' | '30d' | '90d';
export type DashboardStatusFilter = 'all' | 'success' | 'error' | 'warning';

export interface DashboardFilters {
    dateRange: DashboardDateRange;
    status: DashboardStatusFilter;
}

export function parseDashboardFilters(url: string): DashboardFilters {
    const params = new URLSearchParams(url.split('?')[1] ?? '');
    return {
        dateRange: (params.get('dateRange') ?? '30d') as DashboardDateRange,
        status:    (params.get('status')    ?? 'all') as DashboardStatusFilter,
    };
}

const DATE_RANGES: { key: DashboardDateRange; label: string }[] = [
    { key: 'today', label: 'Today' },
    { key: '7d',    label: '7 days' },
    { key: '30d',   label: '30 days' },
    { key: '90d',   label: '90 days' },
];

const STATUS_FILTERS: { key: DashboardStatusFilter; label: string; color: string }[] = [
    { key: 'all',     label: 'All',     color: 'var(--muted)' },
    { key: 'success', label: 'Success', color: 'var(--success)' },
    { key: 'error',   label: 'Error',   color: 'var(--error)' },
    { key: 'warning', label: 'Warning', color: 'var(--warning)' },
];

const sectionLabel: React.CSSProperties = {
    fontSize: 'var(--font-size-xs)',
    color: 'var(--muted)',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 6,
};

export default function DashboardSidebarPanel() {
    const { url } = usePage();
    const initial = parseDashboardFilters(url);

    const [dateRange, setDateRange] = useState<DashboardDateRange>(initial.dateRange);
    const [status,    setStatus]    = useState<DashboardStatusFilter>(initial.status);

    function apply(dr: DashboardDateRange, s: DashboardStatusFilter) {
        router.visit('/dashboard', {
            data: { dateRange: dr, status: s },
            preserveState: true,
            preserveScroll: true,
        });
    }

    function handleDateRange(dr: DashboardDateRange) {
        setDateRange(dr);
        apply(dr, status);
    }

    function handleStatus(s: DashboardStatusFilter) {
        setStatus(s);
        apply(dateRange, s);
    }

    function handleReset() {
        setDateRange('30d');
        setStatus('all');
        router.visit('/dashboard', { preserveScroll: true });
    }

    const isFiltered = dateRange !== '30d' || status !== 'all';

    return (
        <div style={{ padding: '12px 12px', display: 'flex', flexDirection: 'column', gap: 20, flex: 1, overflowY: 'auto' }}>

            {/* Section header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <AdjustmentsHorizontalIcon style={{ width: 13, height: 13, color: 'var(--muted)', flexShrink: 0 }} className="" />
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--muted)', fontWeight: 500 }}>Filters</span>
                {isFiltered && (
                    <button
                        onClick={handleReset}
                        style={{
                            marginLeft: 'auto',
                            background: 'none', border: 'none',
                            fontSize: 'var(--font-size-xs)',
                            color: 'var(--accent-text)',
                            cursor: 'pointer', padding: 0,
                        }}
                    >Reset</button>
                )}
            </div>

            {/* Date range */}
            <div>
                <div style={sectionLabel}>Date Range</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                    {DATE_RANGES.map(({ key, label }) => (
                        <button
                            key={key}
                            onClick={() => handleDateRange(key)}
                            style={{
                                padding: '6px 4px',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid ' + (dateRange === key ? 'var(--accent-bg-strong)' : 'var(--border-subtle)'),
                                background: dateRange === key ? 'var(--accent-bg)' : 'var(--surface-subtle)',
                                color: dateRange === key ? 'var(--accent-text)' : 'var(--muted)',
                                fontSize: 'var(--font-size-xs)',
                                fontWeight: dateRange === key ? 600 : 400,
                                cursor: 'pointer',
                                textAlign: 'center',
                                transition: 'background 0.12s, color 0.12s, border-color 0.12s',
                            }}
                        >{label}</button>
                    ))}
                </div>
            </div>

            {/* Activity status */}
            <div>
                <div style={sectionLabel}>Activity Status</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {STATUS_FILTERS.map(({ key, label, color }) => {
                        const active = status === key;
                        return (
                            <button
                                key={key}
                                onClick={() => handleStatus(key)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    padding: '6px 8px',
                                    borderRadius: 'var(--radius-md)',
                                    border: 'none',
                                    background: active ? 'var(--accent-bg)' : 'transparent',
                                    color: active ? 'var(--accent-text)' : 'var(--muted)',
                                    cursor: 'pointer',
                                    fontSize: 'var(--font-size-xs)',
                                    fontWeight: active ? 600 : 400,
                                    textAlign: 'left',
                                    width: '100%',
                                    transition: 'background 0.12s, color 0.12s',
                                }}
                            >
                                <span style={{
                                    width: 7, height: 7, borderRadius: '50%',
                                    background: key === 'all' ? 'var(--border)' : color,
                                    flexShrink: 0,
                                    border: key === 'all' ? '1.5px solid var(--muted)' : 'none',
                                }} />
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>

        </div>
    );
}
