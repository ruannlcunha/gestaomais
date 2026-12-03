import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../../constants';

export function BorderText({ children, style, size, bold, borderWeight, color, borderColor, ...props }) {
    const flatStyle = StyleSheet.flatten(style) || {};
    const shadowWeight = borderWeight ? Number(borderWeight) : 2

    const shadowStyle = {
        ...flatStyle,
        color: borderColor ? borderColor : COLORS.PURE_BLACK,
        position: 'absolute',
        zIndex: 0,
    };

    return (
        <View style={{ position: 'relative' }}>
            <Text {...props} style={[shadowStyle, { top: - shadowWeight, left: - shadowWeight }, size && {fontSize: size}, bold && {fontWeight: 700}]}>{children}</Text>
            <Text {...props} style={[shadowStyle, { top: - shadowWeight, left:  shadowWeight }, size && {fontSize: size}, bold && {fontWeight: 700}]}>{children}</Text>
            <Text {...props} style={[shadowStyle, { top:  shadowWeight, left: - shadowWeight }, size && {fontSize: size}, bold && {fontWeight: 700}]}>{children}</Text>
            <Text {...props} style={[shadowStyle, { top:  shadowWeight, left:  shadowWeight }, size && {fontSize: size}, bold && {fontWeight: 700}]}>{children}</Text>

            <Text {...props} style={[ { zIndex: 1 , color: color ? color : COLORS.WHITE}, flatStyle, size && {fontSize: size}, bold && {fontWeight: 700}]}>
                {children}
            </Text>
        </View>
    );
}