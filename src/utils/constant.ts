import { Platform } from "react-native";
import { isSmallPhone, isTablet, RF, RW } from "./responsive";

const isIos = Platform.OS === "ios"

export const TAB_WIDTH = isTablet()
    ? RW(22)
    : isSmallPhone
        ? RW(44)
        : RW(36);

export const TAB_FONT = isTablet()
    ? RF(14)
    : isSmallPhone
        ? RF(13)
        : RF(15);

export const FILTER_SECTIONS = [
    { key: 'search', label: 'Company Name' },
    { key: 'location', label: 'Location' },
    { key: 'workplace', label: 'Workplace Type' },
    { key: 'jobPosted', label: 'Job Posted' },
    { key: 'deadline', label: 'Job Deadline' },
    { key: 'jobType', label: 'Job Type' },
    { key: 'experience', label: 'Experience Level' },
    { key: 'category', label: 'Job Category' },
    { key: 'salary', label: 'Salary Range' },
] as const;

export const LOCATIONS = ['Dhaka', 'Gazipur', 'Savar', 'Dohar'];

export const WORKPLACE_TYPES = ['Onsite', 'Remote', 'Hybrid'];

export const JOB_TYPES = ['Part-Time', 'Full-time', 'Contractual', 'Internship'];

export const normalizeArray = (res: any): any[] => {
    if (!res) return [];
    if (Array.isArray(res)) return res;
    const quick = [res?.data, res?.result, res?.items]?.find(Array.isArray);
    if (quick) return quick as any[];
    if (typeof res === 'object') {
        const numeric = Object.keys(res)?.filter(k => /^\d+$/?.test(k))?.sort((a, b) => +a - +b)?.map(k => (res as any)[k]);
        if (numeric.length) return numeric as any[];
        for (const v of Object.values(res)) if (Array.isArray(v)) return v as any[];
    }
    return [];
};

export const DISPOSABLE_EMAIL_DOMAINS = [
    'mailinator.com',
    'guerrillamail.com',
    '10minutemail.com',
    'tempmail.com',
    'yopmail.com',
    'trashmail.com',
    'fakeinbox.com',
    'maildrop.cc',
    'dispostable.com',
    'getnada.com',
    'mintemail.com',
    'throwawaymail.com',
    'sharklasers.com',
    'spamgourmet.com',
    'mailnesia.com',
    'mailcatch.com',
    'emailondeck.com',
    'temp-mail.org',
    'temp-mail.io',
    'tempmail.net',
    'tempmail.de',
];

/**
 * Normalize email: trims whitespace and lowercases the email.
 */
export function normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
}

/**
 * Validates email according to RFC, blocks disposable domains, checks for one @, valid domain, length, no spaces.
 * Uniqueness must be checked at API/database level (case-insensitive).
 * Returns true if valid, or a string error message if invalid.
 */
export function validateEmail(email: string): true | string {
    if (!email) return 'Email is required';
    const normalized = normalizeEmail(email);
    if (normalized.length < 3) return 'Email too short';
    if (normalized.length > 254) return 'Email too long';
    if (normalized.includes(' ')) return 'Email cannot contain spaces';
    if ((normalized.match(/@/g) || []).length !== 1) return 'Email must contain exactly one @';

    // RFC 5322 Official Standard regex (simplified for practical use)
    const rfcRegex =
        /^(([^<>()\[\]\\.,;:\s@\"]+(\.[^<>()\[\]\\.,;:\s@\"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
    if (!rfcRegex.test(normalized)) return 'Invalid email address';

    // Block disposable domains
    const domain = normalized.split('@')[1];
    if (DISPOSABLE_EMAIL_DOMAINS.some(d => domain.endsWith(d))) {
        return 'Disposable email addresses are not allowed';
    }
    return true;
}

/**
 * Normalizes Bangladesh phone numbers to the format: 01XXXXXXXXX
 * Accepted input: 01XXXXXXXXX, +8801XXXXXXXXX, 8801XXXXXXXXX, 1XXXXXXXXX
 * Only Bangladesh numbers are accepted. Returns normalized string or null if invalid.
 */
// Normalise phone to 01XXXXXXXXX
export const normalizeBDPhone = (input: string) => {
    let phone = input.replace(/\D/g, ''); // Remove non-digits
    if (phone.startsWith('8801')) {
        phone = phone.slice(2); // Remove '88'
    } else if (phone.startsWith('1') && phone.length === 10) {
        phone = '0' + phone; // Add leading 0
    } else if (phone.startsWith('01') && phone.length === 11) {
        // Already normalized
    } else if (phone.startsWith('880') && phone.length === 13) {
        phone = phone.slice(2); // Remove '88'
    } else if (phone.startsWith('008801')) {
        phone = phone.slice(4); // Remove '0088'
    } else if (phone.startsWith('8801') && phone.length === 13) {
        phone = phone.slice(2); // Remove '88'
    } else if (phone.startsWith('01') && phone.length === 13) {
        phone = phone.slice(2); // Remove '01' (should not happen, fallback)
    }
    if (phone.length === 11 && phone.startsWith('01')) {
        return phone;
    }
    return '';
};

export const validateBDPhone = (phone: string) => {
    const normalized = normalizeBDPhone(phone);
    const regex = /^01[3-9]\d{8}$/;
    return regex.test(normalized || '');
};

export const generateJobLink = (title?: string, location?: string, code?: string) => {
    if (!title || !code) return "";

    const slugify = (text: string) =>
        text
            ?.trim()
            ?.toLowerCase()
            ?.replace(/[^a-z0-9\s-]/g, "")
            ?.replace(/\s+/g, "-")
            ?.replace(/-+/g, "-");

    const slugTitle = slugify(title);
    const slugLocation = location ? slugify(location) : "";
    const slugCode = code.toLowerCase(); // lowercase code as well

    return `https://nextjobz.com.bd/jobs/${slugTitle}${slugLocation ? `-${slugLocation}` : ''}-${slugCode}`;
};

export const normalizeToArray = (value?: string): string[] => {
    if (!value) return [];
    if (Array.isArray(value)) return value;

    const trimmed = String(value)?.trim() || '';
    if (trimmed?.startsWith?.('[')) {
        try {
            const parsed = JSON.parse(trimmed);
            if (Array.isArray(parsed))
                return parsed.map(
                    s =>
                        String(s)
                            ?.replace(/^•\s*|\t/g, '')
                            ?.trim() || '',
                );
        } catch (e: any) {
            // fallback to string
        }
    }
    return trimmed
        .split(',')
        .map(
            s =>
                String(s)
                    ?.replace(/^•\s*|\t/g, '')
                    ?.trim() || '',
        )
        .filter(Boolean);
};

export function formatSalary({
    strSalaryType,
    strCurrency,
    numMinSalary,
    numMaxSalary,
}: {
    strSalaryType: string;
    strCurrency: string;
    numMinSalary: number;
    numMaxSalary: number;
}): string {
    // Currency symbol mapping
    const currencyMap: Record<string, string> = {
        BDT: "৳",
        USD: "$",
        EUR: "€",
        INR: "₹",
        GBP: "£",
    };
    const symbol = currencyMap[strCurrency] || strCurrency || "";

    // Format salary value to K
    const formatK = (n: number) =>
        n >= 1000 ? `${Math.round(n / 1000)}K` : `${Math.round(n)}`;

    if (strSalaryType?.toLowerCase() === "negotiable") {
        return "Negotiable";
    }

    if (strSalaryType?.toLowerCase() === "fixed") {
        return `${symbol}${formatK(numMinSalary)} /Month`;
    }

    if (strSalaryType?.toLowerCase() === "range") {
        return `${symbol}${formatK(numMinSalary)} - ${symbol}${formatK(
            numMaxSalary
        )} /Month`;
    }

    // Fallback
    return `${symbol}${formatK(numMinSalary)}${numMaxSalary ? ` - ${symbol}${formatK(numMaxSalary)}` : ""
        }`;
}

const getCircularReplacer = () => {
    const seen = new WeakSet();
    return (key: any, value: any) => {
        if (typeof value === "object" && value !== null) {
            if (seen.has(value)) {
                return;
            }
            seen.add(value);
        }
        return value;
    };
};

export const debugPrint = (header: string, data: any) => {
    header && isIos ?
        console.log(JSON.stringify(`======= ${header} =======`, getCircularReplacer))
        :
        console.log(JSON.stringify(`======= ${header} =======`, undefined, 2));
    isIos ?
        console.log(JSON.stringify(data, getCircularReplacer))
        :
        console.log(JSON.stringify(data, undefined, 2));
}

export const FONTS = {
    thin: 'Inter-Thin',               // 100
    extraLight: 'Inter-ExtraLight',  // 200
    light: 'Inter-Light',            // 300
    regular: 'Inter-Regular',        // 400
    medium: 'Inter-Medium',          // 500
    semiBold: 'Inter-SemiBold',      // 600
    bold: 'Inter-Bold',              // 700
    extraBold: 'Inter-ExtraBold',    // 800
    black: 'Inter-Black',            // 900
};

export const COUNTRY_LIST = [
    { code: 'AF', name: 'Afghanistan', dialCode: '+93', flag: '🇦🇫' },
    { code: 'AL', name: 'Albania', dialCode: '+355', flag: '🇦🇱' },
    { code: 'DZ', name: 'Algeria', dialCode: '+213', flag: '🇩🇿' },
    { code: 'AR', name: 'Argentina', dialCode: '+54', flag: '🇦🇷' },
    { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺' },
    { code: 'AT', name: 'Austria', dialCode: '+43', flag: '🇦🇹' },
    { code: 'BD', name: 'Bangladesh', dialCode: '+88', flag: '🇧🇩' },
    { code: 'BE', name: 'Belgium', dialCode: '+32', flag: '🇧🇪' },
    { code: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷' },
    { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦' },
    { code: 'CN', name: 'China', dialCode: '+86', flag: '🇨🇳' },
    { code: 'DK', name: 'Denmark', dialCode: '+45', flag: '🇩🇰' },
    { code: 'EG', name: 'Egypt', dialCode: '+20', flag: '🇪🇬' },
    { code: 'FI', name: 'Finland', dialCode: '+358', flag: '🇫🇮' },
    { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
    { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
    { code: 'GR', name: 'Greece', dialCode: '+30', flag: '🇬🇷' },
    { code: 'HK', name: 'Hong Kong', dialCode: '+852', flag: '🇭🇰' },
    { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳' },
    { code: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩' },
    { code: 'IE', name: 'Ireland', dialCode: '+353', flag: '🇮🇪' },
    { code: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹' },
    { code: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵' },
    { code: 'KR', name: 'South Korea', dialCode: '+82', flag: '🇰🇷' },
    { code: 'MY', name: 'Malaysia', dialCode: '+60', flag: '🇲🇾' },
    { code: 'MX', name: 'Mexico', dialCode: '+52', flag: '🇲🇽' },
    { code: 'NP', name: 'Nepal', dialCode: '+977', flag: '🇳🇵' },
    { code: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱' },
    { code: 'NZ', name: 'New Zealand', dialCode: '+64', flag: '🇳🇿' },
    { code: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬' },
    { code: 'NO', name: 'Norway', dialCode: '+47', flag: '🇳🇴' },
    { code: 'PK', name: 'Pakistan', dialCode: '+92', flag: '🇵🇰' },
    { code: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭' },
    { code: 'PL', name: 'Poland', dialCode: '+48', flag: '🇵🇱' },
    { code: 'PT', name: 'Portugal', dialCode: '+351', flag: '🇵🇹' },
    { code: 'QA', name: 'Qatar', dialCode: '+974', flag: '🇶🇦' },
    { code: 'RU', name: 'Russia', dialCode: '+7', flag: '🇷🇺' },
    { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦' },
    { code: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬' },
    { code: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦' },
    { code: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸' },
    { code: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪' },
    { code: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭' },
    { code: 'TH', name: 'Thailand', dialCode: '+66', flag: '🇹🇭' },
    { code: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷' },
    { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪' },
    { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
    { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
    { code: 'VN', name: 'Vietnam', dialCode: '+84', flag: '🇻🇳' },
];