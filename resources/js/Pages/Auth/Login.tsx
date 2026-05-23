import { useForm, Head } from '@inertiajs/react';

interface LoginForm {
    email: string;
    password: string;
    remember: boolean;
}

export default function Login() {
    const { data, setData, post, processing, errors } = useForm<LoginForm>({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    const inputStyle: React.CSSProperties = {
        width: '100%',
        padding: '9px 12px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        background: 'var(--input-bg)',
        color: 'var(--text)',
        fontSize: 'var(--font-size-md)',
        outline: 'none',
    };

    const labelStyle: React.CSSProperties = {
        display: 'block',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 500,
        color: 'var(--muted)',
        marginBottom: 6,
    };

    return (
        <>
            <Head title="Sign in" />
            <div style={{
                minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--bg)', padding: 16,
            }}>
                <div style={{
                    width: '100%', maxWidth: 380,
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 32,
                }}>
                    {/* Logo */}
                    <div style={{ textAlign: 'center', marginBottom: 28 }}>
                        <div style={{
                            width: 40, height: 40, borderRadius: 'var(--radius-lg)',
                            background: 'var(--accent)', margin: '0 auto 12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'var(--bg)', fontWeight: 700, fontSize: 16,
                        }}>D</div>
                        <h1 style={{ fontSize: 18, fontWeight: 600, color: 'var(--strong)', marginBottom: 4 }}>Sign in</h1>
                        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--muted)' }}>Enter your credentials to continue</p>
                    </div>

                    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <div>
                            <label htmlFor="email" style={labelStyle}>Email</label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                style={{ ...inputStyle, borderColor: errors.email ? 'var(--error)' : 'var(--border)' }}
                                required
                            />
                            {errors.email && <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--error)', marginTop: 4 }}>{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="password" style={labelStyle}>Password</label>
                            <input
                                id="password"
                                type="password"
                                autoComplete="current-password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                style={{ ...inputStyle, borderColor: errors.password ? 'var(--error)' : 'var(--border)' }}
                                required
                            />
                            {errors.password && <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--error)', marginTop: 4 }}>{errors.password}</p>}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <input
                                id="remember"
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                style={{ accentColor: 'var(--accent)', width: 14, height: 14 }}
                            />
                            <label htmlFor="remember" style={{ ...labelStyle, marginBottom: 0 }}>Remember me</label>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            style={{
                                padding: '9px 16px', borderRadius: 'var(--radius-md)',
                                background: 'var(--accent)', border: 'none',
                                color: 'var(--bg)', fontWeight: 600,
                                fontSize: 'var(--font-size-md)', cursor: processing ? 'not-allowed' : 'pointer',
                                opacity: processing ? 0.7 : 1, transition: 'opacity 0.15s',
                                width: '100%',
                            }}
                        >
                            {processing ? 'Signing in…' : 'Sign in'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}
