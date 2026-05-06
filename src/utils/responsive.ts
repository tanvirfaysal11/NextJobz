// responsive.ts
import { Dimensions, PixelRatio, Platform } from 'react-native';

const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

// Getter so orientation changes are handled correctly
const getDimensions = () => Dimensions.get('window');

export const isSmallPhone = getDimensions().width <= 380;

export const isTablet = (): boolean => {
    const { width, height } = getDimensions();
    const aspectRatio = height / width;
    return aspectRatio < 1.6 || width >= 600;
};

// --- Horizontal Scale ---
export const RS = (size: number, maxFactor = 1.3): number => {
    const { width } = getDimensions();
    const scale = Math.min(width / BASE_WIDTH, maxFactor);
    return Math.round(PixelRatio.roundToNearestPixel(size * scale));
};

// --- Vertical Scale ---
export const VS = (size: number, maxFactor = 1.3): number => {
    const { height } = getDimensions();
    const scale = Math.min(height / BASE_HEIGHT, maxFactor);
    return Math.round(PixelRatio.roundToNearestPixel(size * scale));
};

// --- Moderate Scale (padding, margin, borderRadius) ---
export const moderateScale = (size: number, factor = 0.5): number =>
    size + (RS(size) - size) * factor;

// --- Responsive Font ---
// - Phones: scales up to ~1.15x to avoid overly large text
// - Tablets: uses a higher cap so text isn't tiny
// - Small phones: scales down slightly
export const RF = (size: number): number => {
    const { width } = getDimensions();

    let scale: number;

    if (isTablet()) {
        // Tablets: allow more growth, capped at 1.35x
        scale = Math.min(width / BASE_WIDTH, 1.35);
    } else if (isSmallPhone) {
        // Small phones: slight downscale
        scale = Math.max(width / BASE_WIDTH, 0.85);
    } else {
        // Normal phones: cap at 1.15x
        scale = Math.min(width / BASE_WIDTH, 1.15);
    }

    // Also respect user's system font size (accessibility)
    const pixelRatioFontScale = PixelRatio.getFontScale();
    const accessibilityFactor = Platform.OS === 'ios'
        ? Math.min(pixelRatioFontScale, 1.3)  // iOS: respect but cap it
        : 1;                                   // Android: PixelRatio already handles it

    return Math.round(
        PixelRatio.roundToNearestPixel(size * scale * accessibilityFactor)
    );
};

// --- Percentage-based Width / Height ---
export const RW = (percentage: number): number => {
    const { width } = getDimensions();
    return width * (percentage / 100);
};

export const RH = (percentage: number): number => {
    const { height } = getDimensions();
    return height * (percentage / 100);
};

// --- Border Radius ---
export const radius = (size: number): number => moderateScale(size);

// --- Spacing (margin/padding) ---
export const spacing = (size: number): number => moderateScale(size);

export default { RF, RS, VS, RW, RH, moderateScale, radius, spacing, isTablet };