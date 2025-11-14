import { Animated, Easing, TextInput, View, StyleSheet } from 'react-native';
import { useState, useEffect, useRef } from "react";

export default function AnimatedPlaceholder({ language, theme, value, onChangeText, style }) {
const placeholders = language === 'hi'
  ? [
      'राइड चाहिए',
      'फ़ोन खो गया',
      'ब्लड डोनर',
      'दवाई चाहिए',
      'इलेक्ट्रीशियन',
      'प्लंबर अभी',
      'कुत्ता घुमाने वाला',
      'खाना डिलीवर',
      'लैपटॉप रिपेयर',
      'ट्यूशन टीचर'
    ]
  : [
      'need ride',
      'lost phone',
      'blood donor',
      'medicine',
      'electrician',
      'plumber now',
      'dog walker',
      'food delivery',
      'laptop repair',
      'home tutor'
    ];

  const [index, setIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const timeoutRef = useRef(null);
  const isMountedRef = useRef(true);

  const animate = (toValue, duration = 400) =>
    new Promise((resolve) => {
      Animated.timing(fadeAnim, {
        toValue,
        duration,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => resolve());
    });

  useEffect(() => {
    isMountedRef.current = true;
    fadeAnim.setValue(0);
    animate(1, 600);

    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [language]);

  useEffect(() => {
    if (value && value.trim().length > 0) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      fadeAnim.setValue(0);
      return;
    }

    fadeAnim.setValue(1);
    const cycleDelay = 4000;

    const tick = async () => {
      if (!isMountedRef.current) return;

      timeoutRef.current = setTimeout(async () => {
        if (!isMountedRef.current || (value && value.trim().length > 0)) return;

        await animate(0, 350);
        setIndex((prev) => (prev + 1) % placeholders.length);
        await animate(1, 350);
        tick();
      }, cycleDelay);
    };

    tick();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [value, language]);

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <TextInput
        style={[
          style,
          styles.input,
          {
            color: theme.text,
          },
        ]}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />

      {/* Animated placeholder only when input empty & not focused */}
      {!focused && !value?.trim() && (
        <Animated.Text
          style={[
            styles.placeholder,
            {
              opacity: fadeAnim,
              color: theme.secondaryText,
            },
          ]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {placeholders[index]}
        </Animated.Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    paddingVertical: 8,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  placeholder: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingVertical: 8,
    fontWeight: '500',
    fontSize: 15,
  },
});
