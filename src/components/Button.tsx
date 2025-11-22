import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { COLORS, SPACING, FONTS } from '../constants/theme';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
    variant?: 'primary' | 'secondary' | 'outline';
}

export default function Button({ title, loading, variant = 'primary', style, disabled, ...props }: ButtonProps) {
    const getBackgroundColor = () => {
        if (disabled) return COLORS.border;
        if (variant === 'primary') return COLORS.primary;
        if (variant === 'secondary') return COLORS.secondary;
        return 'transparent';
    };

    const getTextColor = () => {
        if (disabled) return COLORS.textSecondary;
        if (variant === 'outline') return COLORS.primary;
        return COLORS.surface;
    };

    return (
        <TouchableOpacity
            style={[
                styles.container,
                { backgroundColor: getBackgroundColor(), borderColor: variant === 'outline' ? COLORS.primary : 'transparent' },
                style,
            ]}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.l,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: FONTS.bold,
    },
});
