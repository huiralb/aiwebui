import { useState, useEffect, useCallback } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import type { SharedProps, Theme, Skin, FontSize } from '@/types';
import {
    HomeIcon,
    ChartBarIcon,
    UsersIcon,
    Cog6ToothIcon,
    BellIcon,
    SunIcon,
    MoonIcon,
    ComputerDesktopIcon,
    SwatchIcon,
    XMarkIcon,
} from '@heroicons/react/24/outline';
import DashboardSidebarPanel from '@/Components/DashboardSidebarPanel';

interface NavItem {
    href: string;
    label: string;
    Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

const navItems: NavItem[] = [
    { href: '/dashboard', label: 'Dashboard', Icon: HomeIcon },
    { href: '/analytics', label: 'Analytics',  Icon: ChartBarIcon },
    { href: '/users',     label: 'Users',       Icon: UsersIcon },
    { href: '/settings',  label: 'Settings',    Icon: Cog6ToothIcon },
];

const SKINS: { key: Skin; label: string; accent: string }[] = [
    { key: 'default',       label: 'Gold',          accent: '#B8860B' },
    { key: 'ares',          label: 'Ares',           accent: '#C0392B' },
    { key: 'mono',          label: 'Mono',           accent: '#666666' },
    { key: 'slate',         label: 'Slate',          accent: '#475569' },
    { key: 'poseidon',      label: 'Poseidon',       accent: '#0369A1' },
    { key: 'sisyphus',      label: 'Sisyphus',       accent: '#7C3AED' },
    { key: 'charizard',     label: 'Charizard',      accent: '#EA580C' },
    { key: 'sienna',        label: 'Sienna',         accent: '#D97757' },
    { key: 'catppuccin',    label: 'Catppuccin',     accent: '#8839EF' },
    { key: 'nous',          label: 'Nous',           accent: '#2563EB' },
    { key: 'geist-contrast',label: 'Geist Contrast', accent: '#000000' },
];

function applyTheme(theme: Theme): void {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', theme);
}

function applySkin(skin: Skin): void {
    if (skin === 'default') {
        delete document.documentElement.dataset.skin;
        localStorage.removeItem('skin');
    } else {
        document.documentElement.dataset.skin = skin;
        localStorage.setItem('skin', skin);
    }
}

function applyFontSize(size: FontSize): void {
    if (size === 'default') {
        delete document.documentElement.dataset.fontSize;
        localStorage.removeItem('fontSize');
    } else {
        document.documentElement.dataset.fontSize = size;
        localStorage.setItem('fontSize', size);
    }
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { url, props } = usePage<SharedProps>();
    const user = props.auth?.user;

    const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => localStorage.getItem('sidebar-open') !== '0');
    const [appearOpen,  setAppearOpen]  = useState(false);
    const [theme,       setTheme]       = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'system');
    const [skin,        setSkin]        = useState<Skin>(() => (localStorage.getItem('skin') as Skin) || 'default');
    const [fontSize,    setFontSize]    = useState<FontSize>(() => (localStorage.getItem('fontSize') as FontSize) || 'default');

    /* Track OS dark mode for system theme */
    useEffect(() => {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const handler = () => { if (theme === 'system') applyTheme('system'); };
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, [theme]);

    const handleTheme = useCallback((t: Theme) => { setTheme(t); applyTheme(t); }, []);
    const handleSkin  = useCallback((s: Skin)  => { setSkin(s);  applySkin(s);  }, []);
    const handleFontSize = useCallback((fs: FontSize) => { setFontSize(fs); applyFontSize(fs); }, []);

    const handleLogout = () => router.post('/logout');

    const initials = user?.name
        ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
        : '?';

    /* Active nav item derived from pathname only so query params keep the dashboard panel alive */
    const currentPath = url.split('?')[0].split('#')[0];
    const activeNav = navItems.find(({ href }) => currentPath === href || currentPath.startsWith(href + '/'));

    /* Rail icon click: toggle panel if already active, else navigate */
    const handleRailClick = useCallback((item: NavItem) => {
        const isActive = currentPath === item.href || currentPath.startsWith(item.href + '/');
        if (isActive) {
            setSidebarOpen((o) => {
                localStorage.setItem('sidebar-open', o ? '0' : '1');
                return !o;
            });
        } else {
            setSidebarOpen(true);
            localStorage.setItem('sidebar-open', '1');
            router.visit(item.href);
        }
    }, [currentPath]);

    return (
        <div style={{ display: 'flex', height: '100vh', background: 'var(--bg)', color: 'var(--text)', overflow: 'hidden' }}>

            {/* ── Rail (48px icon strip) ── */}
            <nav style={{
                width: 48,
                flexShrink: 0,
                background: 'var(--sidebar)',
                borderRight: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '8px 0',
                gap: 2,
                zIndex: 2,
            }}>
                {/* Logo mark */}
                <div style={{
                    width: 28, height: 28, borderRadius: 'var(--radius-md)',
                    background: 'var(--accent)', color: 'var(--bg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 11, flexShrink: 0, marginBottom: 10,
                }}>D</div>

                {/* Nav icons */}
                {navItems.map((item) => {
                    const { href, label, Icon } = item;
                    const active = currentPath === href || currentPath.startsWith(href + '/');
                    return (
                        <button
                            key={href}
                            onClick={() => handleRailClick(item)}
                            title={label}
                            style={{
                                position: 'relative',
                                width: 36, height: 36,
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                background: active ? 'var(--accent-bg)' : 'transparent',
                                color: active ? 'var(--accent-text)' : 'var(--muted)',
                                cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                transition: 'color 0.12s, background 0.12s',
                            }}
                        >
                            {/* Active indicator bar */}
                            {active && (
                                <span style={{
                                    position: 'absolute', left: -6, top: '50%',
                                    transform: 'translateY(-50%)',
                                    width: 3, height: 16,
                                    background: 'var(--accent)',
                                    borderRadius: '0 2px 2px 0',
                                }} />
                            )}
                            <Icon style={{ width: 16, height: 16 }} className="" />
                        </button>
                    );
                })}

                {/* Spacer */}
                <div style={{ flex: 1 }} />

                {/* User avatar */}
                {user && (
                    <div
                        title={`${user.name}\n${user.email}`}
                        style={{
                            width: 28, height: 28, borderRadius: 'var(--radius-pill)',
                            background: 'var(--accent-bg-strong)', color: 'var(--accent-text)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 10, fontWeight: 700, flexShrink: 0, cursor: 'default',
                            marginBottom: 4,
                        }}
                    >{initials}</div>
                )}
            </nav>

            {/* ── Sidebar panel (collapsible) ── */}
            <aside style={{
                width: sidebarOpen ? 240 : 0,
                flexShrink: 0,
                background: 'var(--sidebar)',
                borderRight: sidebarOpen ? '1px solid var(--border)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                transition: 'width 0.22s cubic-bezier(0.22,1,0.36,1)',
            }}>
                {/* Panel header */}
                <div style={{
                    padding: '16px 16px 12px',
                    borderBottom: '1px solid var(--border)',
                    minHeight: 56, display: 'flex', alignItems: 'center',
                    flexShrink: 0,
                }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--strong)', whiteSpace: 'nowrap' }}>
                        {activeNav?.label ?? 'Menu'}
                    </div>
                </div>

                {/* Panel content — context-aware per active nav item */}
                {activeNav?.href === '/dashboard' ? (
                    <DashboardSidebarPanel />
                ) : (
                    <nav style={{ flex: 1, padding: '8px 8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
                        {navItems.map(({ href, label, Icon }) => {
                            const active = currentPath === href || currentPath.startsWith(href + '/');
                            return (
                                <Link key={href} href={href} style={{
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    padding: '7px 10px',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                    fontWeight: active ? 500 : 400,
                                    color: active ? 'var(--accent-text)' : 'var(--muted)',
                                    background: active ? 'var(--accent-bg)' : 'transparent',
                                    textDecoration: 'none',
                                    transition: 'background 0.12s, color 0.12s',
                                    whiteSpace: 'nowrap',
                                }}>
                                    <Icon style={{ width: 14, height: 14, flexShrink: 0 }} className="" />
                                    {label}
                                </Link>
                            );
                        })}
                    </nav>
                )}

                {/* User info footer */}
                {user && (
                    <div style={{
                        padding: '12px', borderTop: '1px solid var(--border)',
                        display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0,
                    }}>
                        <div style={{
                            width: 26, height: 26, borderRadius: 'var(--radius-pill)',
                            background: 'var(--accent-bg-strong)', color: 'var(--accent-text)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 10, fontWeight: 700, flexShrink: 0,
                        }}>{initials}</div>
                        <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--strong)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</div>
                        </div>
                    </div>
                )}
            </aside>

            {/* ── Main area ── */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

                {/* Topbar */}
                <header style={{
                    height: 56, background: 'var(--topbar-bg)',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', padding: '0 20px', gap: 12,
                    backdropFilter: 'blur(8px)',
                    flexShrink: 0,
                }}>
                    <div style={{ flex: 1 }} />

                    {/* Notification bell */}
                    <button style={{ padding: 6, borderRadius: 'var(--radius-md)', background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', position: 'relative' }}>
                        <BellIcon style={{ width: 18, height: 18 }} className="" />
                    </button>

                    {/* Appearance toggle */}
                    <button
                        onClick={() => setAppearOpen((o) => !o)}
                        style={{
                            padding: 6, borderRadius: 'var(--radius-md)',
                            background: appearOpen ? 'var(--accent-bg)' : 'transparent',
                            border: '1px solid ' + (appearOpen ? 'var(--accent-bg-strong)' : 'transparent'),
                            color: appearOpen ? 'var(--accent-text)' : 'var(--muted)',
                            cursor: 'pointer',
                        }}
                        title="Appearance"
                    >
                        <SwatchIcon style={{ width: 18, height: 18 }} className="" />
                    </button>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        style={{
                            padding: '5px 10px', borderRadius: 'var(--radius-md)',
                            background: 'var(--surface-subtle)', border: '1px solid var(--border-subtle)',
                            color: 'var(--muted)', cursor: 'pointer',
                            fontSize: 'var(--font-size-sm)',
                        }}
                    >Logout</button>
                </header>

                {/* Page content */}
                <main style={{ flex: 1, overflow: 'auto', padding: 24 }}>
                    {children}
                </main>
            </div>

            {/* ── Appearance panel (slide-in) ── */}
            {appearOpen && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 50,
                }}>
                    {/* Backdrop */}
                    <div style={{ position: 'absolute', inset: 0 }} onClick={() => setAppearOpen(false)} />

                    {/* Panel */}
                    <aside style={{
                        position: 'absolute', top: 0, right: 0, bottom: 0, width: 280,
                        background: 'var(--sidebar)', borderLeft: '1px solid var(--border)',
                        padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 20,
                    }}>
                        {/* Header */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--strong)' }}>Appearance</div>
                            <button onClick={() => setAppearOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', padding: 2 }}>
                                <XMarkIcon style={{ width: 16, height: 16 }} className="" />
                            </button>
                        </div>

                        {/* Theme */}
                        <div>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>Theme</div>
                            <div style={{ display: 'flex', gap: 6 }}>
                                {([
                                    { key: 'system', label: 'System', Icon: ComputerDesktopIcon },
                                    { key: 'light',  label: 'Light',  Icon: SunIcon },
                                    { key: 'dark',   label: 'Dark',   Icon: MoonIcon },
                                ] as { key: Theme; label: string; Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }> }[]).map(({ key, label, Icon }) => (
                                    <button key={key} onClick={() => handleTheme(key)} style={{
                                        flex: 1, padding: '7px 4px', borderRadius: 'var(--radius-md)',
                                        background: theme === key ? 'var(--accent-bg-strong)' : 'var(--surface-subtle)',
                                        border: '1px solid ' + (theme === key ? 'var(--accent-bg-strong)' : 'var(--border-subtle)'),
                                        color: theme === key ? 'var(--accent-text)' : 'var(--muted)',
                                        cursor: 'pointer', fontSize: 'var(--font-size-xs)', fontWeight: theme === key ? 600 : 400,
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                                    }}>
                                        <Icon style={{ width: 14, height: 14 }} className="" />
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Skin */}
                        <div>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>Skin</div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                                {SKINS.map(({ key, label, accent }) => (
                                    <button key={key} onClick={() => handleSkin(key)} style={{
                                        padding: '7px 4px', borderRadius: 'var(--radius-md)',
                                        background: skin === key ? 'var(--accent-bg)' : 'var(--surface-subtle)',
                                        border: '1px solid ' + (skin === key ? 'var(--accent-bg-strong)' : 'var(--border-subtle)'),
                                        color: skin === key ? 'var(--accent-text)' : 'var(--muted)',
                                        cursor: 'pointer', fontSize: 'var(--font-size-xs)', fontWeight: skin === key ? 600 : 400,
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                                    }}>
                                        <span style={{ width: 14, height: 14, borderRadius: 'var(--radius-pill)', background: accent, display: 'block', border: '1px solid rgba(0,0,0,0.12)' }} />
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Font size */}
                        <div>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>Font Size</div>
                            <div style={{ display: 'flex', gap: 6 }}>
                                {(['small', 'default', 'large', 'xlarge'] as FontSize[]).map((fs) => (
                                    <button key={fs} onClick={() => handleFontSize(fs)} style={{
                                        flex: 1, padding: '5px 4px', borderRadius: 'var(--radius-md)',
                                        background: fontSize === fs ? 'var(--accent-bg-strong)' : 'var(--surface-subtle)',
                                        border: '1px solid ' + (fontSize === fs ? 'var(--accent-bg-strong)' : 'var(--border-subtle)'),
                                        color: fontSize === fs ? 'var(--accent-text)' : 'var(--muted)',
                                        cursor: 'pointer', fontSize: 'var(--font-size-xs)', fontWeight: fontSize === fs ? 600 : 400, textTransform: 'capitalize',
                                    }}>{fs}</button>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}
