export interface User {
    id: number;
    name: string;
    email: string;
}

export interface Auth {
    user: User | null;
}

export interface Flash {
    success?: string | null;
    error?: string | null;
}

export interface SharedProps {
    auth: Auth;
    flash: Flash;
    [key: string]: unknown;
}

export type Theme = 'system' | 'light' | 'dark';

export type Skin =
    | 'default'
    | 'ares'
    | 'mono'
    | 'slate'
    | 'poseidon'
    | 'sisyphus'
    | 'charizard'
    | 'sienna'
    | 'catppuccin'
    | 'nous'
    | 'geist-contrast';

export type FontSize = 'small' | 'default' | 'large' | 'xlarge';
