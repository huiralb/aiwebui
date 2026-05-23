import { Head } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { parseDashboardFilters } from '@/Components/DashboardSidebarPanel';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

interface StatCard {
    label: string;
    value: string;
    delta: string;
    positive: boolean;
}

interface DashboardProps {
    stats?: StatCard[];
}

const defaultStats: StatCard[] = [
    { label: 'Total Users',    value: '12,840', delta: '+8.2%',  positive: true },
    { label: 'Revenue',        value: '$48,290', delta: '+12.5%', positive: true },
    { label: 'Active Sessions',value: '1,073',  delta: '-2.1%',  positive: false },
    { label: 'Conversion',     value: '3.6%',   delta: '+0.4%',  positive: true },
];

const chartDataByRange: Record<string, { month: string; value: number }[]> = {
    today: [
        { month: '08:00', value: 320 },
        { month: '10:00', value: 580 },
        { month: '12:00', value: 740 },
        { month: '14:00', value: 610 },
        { month: '16:00', value: 890 },
        { month: '18:00', value: 720 },
    ],
    '7d': [
        { month: 'Mon', value: 1200 },
        { month: 'Tue', value: 1800 },
        { month: 'Wed', value: 1500 },
        { month: 'Thu', value: 2200 },
        { month: 'Fri', value: 2800 },
        { month: 'Sat', value: 2100 },
        { month: 'Sun', value: 1900 },
    ],
    '30d': [
        { month: 'Jan', value: 3200 },
        { month: 'Feb', value: 4800 },
        { month: 'Mar', value: 4100 },
        { month: 'Apr', value: 6200 },
        { month: 'May', value: 5800 },
        { month: 'Jun', value: 7400 },
        { month: 'Jul', value: 8100 },
    ],
    '90d': [
        { month: 'Q1 W1', value: 5200 },
        { month: 'Q1 W2', value: 7100 },
        { month: 'Q1 W3', value: 6800 },
        { month: 'Q1 W4', value: 9400 },
        { month: 'Q2 W1', value: 11200 },
        { month: 'Q2 W2', value: 10500 },
        { month: 'Q2 W3', value: 13800 },
        { month: 'Q2 W4', value: 15100 },
    ],
};

const recentActivity = [
    { id: 1, user: 'Alice Smith',    action: 'Created report',   time: '2m ago',  status: 'success' },
    { id: 2, user: 'Bob Johnson',    action: 'Updated settings', time: '15m ago', status: 'success' },
    { id: 3, user: 'Carol White',    action: 'Login failed',     time: '1h ago',  status: 'error' },
    { id: 4, user: 'Dan Brown',      action: 'Exported CSV',     time: '2h ago',  status: 'success' },
    { id: 5, user: 'Eve Martinez',   action: 'Changed password', time: '3h ago',  status: 'warning' },
];

function StatCard({ label, value, delta, positive }: StatCard) {
    return (
        <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-card)',
            padding: '16px 20px',
        }}>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--muted)', marginBottom: 8 }}>{label}</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--strong)', marginBottom: 6 }}>{value}</div>
            <div style={{
                fontSize: 'var(--font-size-xs)',
                color: positive ? 'var(--success)' : 'var(--error)',
                fontWeight: 500,
            }}>{delta} vs last month</div>
        </div>
    );
}

const statusColors: Record<string, string> = {
    success: 'var(--success)',
    error:   'var(--error)',
    warning: 'var(--warning)',
};

export default function Dashboard({ stats = defaultStats }: DashboardProps) {
    const { url } = usePage();
    const { dateRange, status } = parseDashboardFilters(url);

    const chartData = chartDataByRange[dateRange] ?? chartDataByRange['30d'];

    const filteredActivity = status === 'all'
        ? recentActivity
        : recentActivity.filter((r) => r.status === status);

    const chartLabel: Record<string, string> = {
        today: 'Revenue today (hourly)',
        '7d':  'Revenue — last 7 days',
        '30d': 'Revenue over time',
        '90d': 'Revenue — last 90 days',
    };
    return (
        <>
            <Head title="Dashboard" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

                {/* Page header */}
                <div>
                    <h1 style={{ fontSize: 18, fontWeight: 600, color: 'var(--strong)', marginBottom: 4 }}>Dashboard</h1>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--muted)' }}>Overview of your application metrics.</p>
                </div>

                {/* Stat cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
                    {stats.map((s) => <StatCard key={s.label} {...s} />)}
                </div>

                {/* Chart */}
                <div style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-card)',
                    padding: '20px',
                }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--strong)', marginBottom: 16 }}>{chartLabel[dateRange] ?? 'Revenue over time'}</div>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%"  stopColor="var(--accent)" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--surface)', border: '1px solid var(--border)',
                                    borderRadius: 8, fontSize: 12, color: 'var(--text)',
                                }}
                                itemStyle={{ color: 'var(--accent-text)' }}
                                cursor={{ stroke: 'var(--border)', strokeWidth: 1 }}
                            />
                            <Area type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} fill="url(#colorValue)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Recent activity table */}
                <div style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-card)',
                    overflow: 'hidden',
                }}>
                    <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--strong)' }}>Recent Activity</div>
                        {status !== 'all' && (
                            <span style={{
                                fontSize: 'var(--font-size-xs)', color: 'var(--accent-text)',
                                background: 'var(--accent-bg)', padding: '2px 8px',
                                borderRadius: 'var(--radius-pill)', fontWeight: 500,
                            }}>{status}</span>
                        )}
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: 'var(--surface-subtle)' }}>
                                {['User', 'Action', 'Status', 'Time'].map((h) => (
                                    <th key={h} style={{
                                        padding: '10px 20px', textAlign: 'left',
                                        fontSize: 'var(--font-size-xs)', fontWeight: 500,
                                        color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em',
                                    }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredActivity.length === 0 ? (
                                <tr>
                                    <td colSpan={4} style={{ padding: '24px 20px', textAlign: 'center', fontSize: 'var(--font-size-sm)', color: 'var(--muted)' }}>
                                        No activity matches the current filter.
                                    </td>
                                </tr>
                            ) : filteredActivity.map((row, i) => (
                                <tr key={row.id} style={{ borderTop: i === 0 ? 'none' : '1px solid var(--border-subtle)' }}>
                                    <td style={{ padding: '12px 20px', fontSize: 'var(--font-size-sm)', color: 'var(--strong)', fontWeight: 500 }}>{row.user}</td>
                                    <td style={{ padding: '12px 20px', fontSize: 'var(--font-size-sm)', color: 'var(--text)' }}>{row.action}</td>
                                    <td style={{ padding: '12px 20px' }}>
                                        <span style={{
                                            display: 'inline-flex', alignItems: 'center', gap: 5,
                                            fontSize: 'var(--font-size-xs)', fontWeight: 500,
                                            color: statusColors[row.status],
                                            padding: '2px 8px',
                                            background: statusColors[row.status] ? statusColors[row.status].replace('var(', 'color-mix(in srgb, ').replace(')', ' 12%, transparent)') : 'transparent',
                                            borderRadius: 'var(--radius-pill)',
                                        }}>
                                            <span style={{ width: 5, height: 5, borderRadius: '50%', background: statusColors[row.status], display: 'inline-block' }} />
                                            {row.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 20px', fontSize: 'var(--font-size-xs)', color: 'var(--muted)' }}>{row.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
