import { useContext, useEffect, useState, useCallback } from "react";
import { View, Text, StyleSheet, AppState } from "react-native";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext } from "../../context/LanguageContext";
import { useFocusEffect } from "@react-navigation/native";

const ExpiryClockSimple = ({ expiryDate }) => {
    const { theme } = useContext(ThemeContext);
    const { language } = useContext(LanguageContext);
    const [timeLeft, setTimeLeft] = useState(0);

    // Function to calculate remaining seconds from expiry date
    const calculateTimeLeft = () => {
        const expiry = new Date(expiryDate);
        const now = new Date();
        const diff = expiry - now; // milliseconds difference
        return diff > 0 ? Math.floor(diff / 1000) : 0;
    };

    // Initialize and start countdown
    useEffect(() => {
        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        // Listen for app state changes (background/foreground)
        const subscription = AppState.addEventListener("change", (nextState) => {
            if (nextState === "active") {
                // recalc when app comes back to foreground
                setTimeLeft(calculateTimeLeft());
            }
        });

        return () => {
            clearInterval(timer);
            subscription.remove();
        };
    }, [expiryDate]);

    // 🔄 Recalculate when screen refocuses (navigation)
    useFocusEffect(
        useCallback(() => {
            setTimeLeft(calculateTimeLeft());
        }, [expiryDate])
    );

    const remainingHours = Math.floor(timeLeft / 3600);
    const remainingMin = Math.floor((timeLeft % 3600) / 60);
    const remainingSec = timeLeft % 60;

    // Only show timer when less than 1 hour left
    if (remainingHours >= 1) return null;

    return (
        <View style={styles.container}>
            {timeLeft > 0 ? (
                <Text style={[styles.text, { color: theme.secondaryText }]}>
                    {language === 'en'
                        ? '(This Bolt Will Expire in: '
                        : '(यह बोल्ट समाप्त होगा: '}
                    <Text style={{ color: theme.accent }}>
                        {remainingMin} {language === 'en' ? 'min' : 'मिनट'}{' '}
                        {remainingSec} {language === 'en' ? 'sec)' : 'सेकंड में)'}
                    </Text>
                </Text>

            ) : (
                <></>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        fontSize: 13,
        fontWeight: "600",
    },
});

export default ExpiryClockSimple;
