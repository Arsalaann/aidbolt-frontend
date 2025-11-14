import { useState, useEffect, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, Animated, Vibration, } from "react-native";
import * as NavigationBar from 'expo-navigation-bar';
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./styles/Welcome.styles";

const phoneRegex = /^[0-9]{10}$/;

export default function Welcome({ navigation }) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const inputsRef = useRef([]);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ])
    );

    const timer = setTimeout(() => pulse.start(), 100); // start slightly later
    return () => {
      clearTimeout(timer);
      pulse.stop();
    };
  }, []);



  // Shake animation for invalid input
  const triggerShake = () => {
    Vibration.vibrate(200);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 3, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -3, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 2, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -2, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };


  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden');
    const checkLastOtpTime = async () => {
      const lastSentTime = Number(await AsyncStorage.getItem("lastOtpSent"));
      if (lastSentTime) {
        const elapsed = Math.floor((Date.now() - lastSentTime) / 1000);
        if (elapsed < 30) setResendTimer(30 - elapsed);
      }
    };

    checkLastOtpTime();
  }, []);



  // Countdown for resend OTP
  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => setResendTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);


  // Handle OTP input
  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((d) => d !== "")) {
      //send otp for verification and can also show the text 'verifying otp'
      navigation.replace("Home");
    }
  };

  const handleGetOtp = async () => {
    if (phone.length === 0) {
      setErrorMessage("Phone Number required.");
      triggerShake();
      return;
    }
    if (!phoneRegex.test(phone.trim())) {
      setErrorMessage("Enter a valid 10-digit phone number.");
      triggerShake();
      return;
    }

    setErrorMessage("");
    setOtpSent(true);
    setResendTimer(30);
    await AsyncStorage.setItem("lastOtpSent", Date.now().toString());
  };

  const handleResendOtp = () => {
    if (resendTimer > 0) return;
    setResendTimer(30);
  };

  const handleChangeNumber = () => {
    setOtpSent(false);
    setOtp(["", "", "", "", "", ""]);
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Welcome to AidBo</Text>

        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <Ionicons name="flash" size={30} color="#00d9ffff" />
        </Animated.View>
        <Text style={styles.title}>t </Text>
      </View>

      <Text style={styles.subtitle}>Fast help. Real trust. Right now.</Text>

      {/* Phone number input */}
      {!otpSent && (
        <>
          <Animated.View
            style={[
              styles.inputContainer,
              { transform: [{ translateX: shakeAnim }] },
            ]}
          >
            <Ionicons
              name="call-outline"
              size={22}
              color="#6C5CE7"
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              placeholderTextColor="#888"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(e) => { setPhone(e); setErrorMessage('') }}
            />
          </Animated.View>

          <TouchableOpacity
            style={[styles.primaryButton, errorMessage ? { backgroundColor: "#d4d0ffff", borderBottomColor: "#b3abffff" } : null,]}
            onPress={handleGetOtp}
          >

            {errorMessage ?
              <Text style={styles.errorText}>{errorMessage}</Text>
              :
              <Text style={styles.primaryButtonText}>Get OTP</Text>
            }
          </TouchableOpacity>
        </>
      )}

      {/* OTP Section */}
      {otpSent && (
        <View style={styles.otpSection}>
          <Text style={styles.otpLabel}>Enter 6-digit OTP</Text>

          <View style={styles.otpInputRow}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputsRef.current[index] = ref)}
                style={styles.otpInput}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleOtpChange(text, index)}
              />
            ))}
          </View>

          {/* Options */}
          <View style={styles.otpOptionsRow}>
            <TouchableOpacity onPress={handleChangeNumber}>
              <Text style={styles.optionText}>Change Number</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleResendOtp} disabled={resendTimer > 0}>
              <Text
                style={[
                  styles.optionText,
                  resendTimer > 0 && styles.disabledOptionText,
                ]}
              >
                {resendTimer > 0
                  ? `Resend OTP (${resendTimer}s)`
                  : "Resend OTP"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}
