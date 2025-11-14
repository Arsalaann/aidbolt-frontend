import { useState, useEffect, useCallback } from "react";
import { View, Text, AppState } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";

export default function ExpiryClock({ theme, language, expiryDate }) {
  const [timeLeft, setTimeLeft] = useState(0);

  // Format time values to always show 2 digits (e.g., 05)
  const formatTime = (value) => String(value).padStart(2, "0");

  // Calculate remaining seconds
  const calculateTimeLeft = () => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    const diff = expiry - now; // milliseconds
    return diff > 0 ? Math.floor(diff / 1000) : 0;
  };

  // Initialize + start countdown
  useEffect(() => {
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    // Recalculate on app foreground
    const subscription = AppState.addEventListener("change", (nextState) => {
      if (nextState === "active") {
        setTimeLeft(calculateTimeLeft());
      }
    });

    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [expiryDate]);

  // Recalculate when screen regains focus
  useFocusEffect(
    useCallback(() => {
      setTimeLeft(calculateTimeLeft());
    }, [expiryDate])
  );

  // Break seconds into days, hours, minutes, seconds
  const days = Math.floor(timeLeft / (3600 * 24));
  const hours = Math.floor((timeLeft % (3600 * 24)) / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  // When time runs out
  if (timeLeft <= 0) {
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.surface,
          paddingVertical: 5,
          borderRadius: 14,
          marginHorizontal: 10,
          marginBottom: 10,
          borderWidth: 1,
          borderColor: theme.border,
        }}
      >
        <Ionicons name="time" size={30} color={theme.accent} />
        <Text
          style={{
            color: theme.secondaryText,
            fontSize: 16,
            fontWeight: "600",
            marginLeft: 8,
          }}
        >
          {language === "hi" ? "समाप्त हो गया" : "Expired"}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-evenly",
        marginBottom:10
      }}
    >
      {/* 🕒 Clock Icon */}
      <View style={{ alignItems: "center" }}>
        <Ionicons name="time" size={30} color={theme.accent} />
        <Text
          style={{
            color: theme.secondaryText,
            fontSize: 13,
            fontWeight: "500",
          }}
        >
          {language === "hi" ? "समाप्त होने में:" : "Expires in:"}
        </Text>
      </View>

      <Text style={{ color: theme.secondaryText, fontSize: 30, fontWeight: 100 }}>
        |
      </Text>

      {/* 📅 Days */}
      <View style={{ alignItems: "center" }}>
        <Text style={{ color: theme.accent, fontSize: 28, fontWeight: "700" }}>
          {formatTime(days)}
        </Text>
        <Text style={{ color: theme.secondaryText, fontSize: 13, fontWeight: "500" }}>
          {language === "hi" ? "दिन" : "Days"}
        </Text>
      </View>

      <Text style={{ color: theme.secondaryText, fontSize: 30, fontWeight: 100 }}>
        |
      </Text>

      {/* 🕐 Hours */}
      <View style={{ alignItems: "center" }}>
        <Text style={{ color: theme.accent, fontSize: 28, fontWeight: "700" }}>
          {formatTime(hours)}
        </Text>
        <Text style={{ color: theme.secondaryText, fontSize: 13, fontWeight: "500" }}>
          {language === "hi" ? "घंटे" : "Hours"}
        </Text>
      </View>

      <Text style={{ color: theme.secondaryText, fontSize: 30, fontWeight: 100 }}>
        |
      </Text>

      {/* ⏱️ Minutes */}
      <View style={{ alignItems: "center" }}>
        <Text style={{ color: theme.accent, fontSize: 28, fontWeight: "700" }}>
          {formatTime(minutes)}
        </Text>
        <Text style={{ color: theme.secondaryText, fontSize: 13, fontWeight: "500" }}>
          {language === "hi" ? "मिनट" : "Min"}
        </Text>
      </View>

      <Text style={{ color: theme.secondaryText, fontSize: 30, fontWeight: 100 }}>
        |
      </Text>

      {/* ⏲️ Seconds */}
      <View style={{ alignItems: "center" }}>
        <Text style={{ color: theme.accent, fontSize: 28, fontWeight: "700" }}>
          {formatTime(seconds)}
        </Text>
        <Text style={{ color: theme.secondaryText, fontSize: 13, fontWeight: "500" }}>
          {language === "hi" ? "सेकंड" : "Sec"}
        </Text>
      </View>
    </View>
  );
}
