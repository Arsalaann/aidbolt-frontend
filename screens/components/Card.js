import { useContext, useState, useRef, useEffect } from 'react';
import {
    View,
    Alert,
    Text,
    FlatList,
    TouchableOpacity,
    Animated,
    Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import getHomeStyles from '../styles/Home.styles.js';
import { ThemeContext } from '../../context/ThemeContext.js';
import { LanguageContext } from '../../context/LanguageContext.js';
import ContactActions from './ContactActions.js';
import DetailedCard from './DetailedCard.js';
import bolts from '../mockBolts.js'
import ExpiryClockSimple from './ExpiryClockSimple.js';

export default function Card({ searchText = '', activeTab }) {
    const { theme } = useContext(ThemeContext);
    const { language } = useContext(LanguageContext);
    const styles = getHomeStyles(theme);
    const [activeTooltip, setActiveTooltip] = useState(null);
    const [savedPosts, setSavedPosts] = useState([]);
    const [currentdetailedView, setCurrentDetailedView] = useState('');

    const toggleSave = (id) => {
        setSavedPosts((prev) =>
            prev.includes(id)
                ? prev.filter((x) => x !== id)
                : [...prev, id]
        );
    };

    const q = String(searchText || '').toLowerCase();
    const filteredbolts = Array.isArray(bolts)
        ? bolts.filter((item) =>
            String(item?.message || '').toLowerCase().includes(q)
        )
        : [];

    const dataToShow =
        activeTab === 'Offerings'
            ? filteredbolts.filter((i) => i?.aidType === 'Offering')
            : filteredbolts.filter((i) => i?.aidType === 'Request');

    function SwipeToDetailItem({ item }) {
        const isSaved = savedPosts.includes(item.id);
        const translateX = useRef(new Animated.Value(0)).current;
        const opacity = useRef(new Animated.Value(1)).current;
        const animRunning = useRef(false);

        const openDetailWithAnimation = () => {
            if (animRunning.current) return;
            animRunning.current = true;

            Animated.timing(opacity, {
                toValue: 0,
                duration: 300, // smooth fade
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }).start(() => {
                setCurrentDetailedView(item.id);
                animRunning.current = false;
            });
        };

        const tabs = {
            Request: language === 'hi' ? 'अनुरोध' : 'Request',
            Offering: language === 'hi' ? 'सहायता' : 'Offering',
        };

        return (
            <View>
                {currentdetailedView === item.id ? (
                    <DetailedCard item={item} isSaved={savedPosts.includes(item.id)} toggleSave={toggleSave} setCurrentDetailedView={setCurrentDetailedView} />
                ) : (
                    <Animated.View
                        style={[styles.requestCard,
                        {
                            transform: [{ translateX }],
                            opacity,
                            shadowColor: 'none',
                            elevation: 0,
                            marginBottom: 3,
                            marginHorizontal: 0,
                            borderBottomWidth: 0,
                            borderTopWidth:1,
                            borderTopColor: theme.border,
                            borderWidth: 0,
                            backgroundColor: theme.background
                        },
                        ]}
                    >
                        <TouchableOpacity
                            onPress={() => setActiveTooltip(null)}
                            activeOpacity={0.9}>



                            {/* Header */}
                            <View style={[styles.cardHeader]}>
                                {/* Share and Save Buttons */}
                                <View style={styles.shareSaveIconContainer}>
                                    {/* Share Button */}
                                    <TouchableOpacity onPress={() => Alert.alert('Will implement...')}>
                                        <Ionicons
                                            name="share-social-outline"
                                            size={26}
                                            color={theme.accent}
                                        />
                                    </TouchableOpacity>

                                    {/* Save Button */}
                                    <TouchableOpacity onPress={() => toggleSave(item.id)}>
                                        <Ionicons
                                            name={isSaved ? 'bookmark' : 'bookmark-outline'}
                                            size={28}
                                            color={theme.accent}
                                        />
                                    </TouchableOpacity>
                                </View>
                                <View style={styles.avatar}>
                                    <Text style={styles.avatarText}>
                                        {String(item.user || '?').charAt(0).toUpperCase()}
                                    </Text>
                                </View>

                                <View style={{ flex: 1, flexDirection: 'column' }}>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            marginBottom: 5,
                                        }}
                                    >
                                        <Text style={[styles.userName]}>{item.user}</Text>

                                        {/* Verification Badge */}
                                        <View style={[styles.verificationWrapper, { marginTop: 10 }]}>
                                            <TouchableOpacity
                                                onPress={() =>
                                                    setActiveTooltip(
                                                        activeTooltip === `verify-${item.id}`
                                                            ? null
                                                            : `verify-${item.id}`
                                                    )
                                                }
                                            >
                                                <Ionicons
                                                    name={
                                                        item.verified
                                                            ? 'checkmark-circle'
                                                            : 'alert-circle-outline'
                                                    }
                                                    size={17}
                                                    color={item.verified ? theme.accent : '#FF9800'}
                                                    style={{ marginLeft: 6 }}
                                                />
                                            </TouchableOpacity>

                                            {activeTooltip === `verify-${item.id}` && (
                                                <View style={styles.tooltipContainer}>
                                                    <View
                                                        style={[
                                                            styles.tooltipBox,
                                                            {
                                                                backgroundColor: theme.card,
                                                                borderColor: item.verified
                                                                    ? theme.accent
                                                                    : '#FF9800',
                                                            },
                                                        ]}
                                                    >
                                                        <Text
                                                            style={[
                                                                styles.tooltipText,
                                                                {
                                                                    color: item.verified
                                                                        ? theme.accent
                                                                        : '#FF9800',
                                                                },
                                                            ]}
                                                        >
                                                            {item.verified
                                                                ? (language === 'hi' ? 'यूज़र वेरिफाइड' : 'User Verified')
                                                                : (language === 'hi' ? 'यूज़र नॉट वेरिफाइड' : 'User Not Verified')}


                                                        </Text>
                                                    </View>
                                                </View>
                                            )}
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                                        <Text style={[styles.aidType, { color: theme.accent }]}>
                                            {tabs[item.aidType]}
                                        </Text>
                                        <ExpiryClockSimple expiryDate={item.expiryDate} />
                                    </View>


                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Text style={styles.title}>{item.title}</Text>
                                        <TouchableOpacity
                                            onPress={openDetailWithAnimation}
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                borderRadius: 8,
                                                zIndex: 5,
                                            }}
                                            activeOpacity={0.8}
                                        >
                                            <Ionicons name="eye-outline" size={25} color={theme.accent} />
                                        </TouchableOpacity>
                                    </View>

                                </View>
                            </View>

                            <ContactActions
                                phoneNumber={item?.phone}
                                onMessagePress={() => Alert.alert('Message', 'Opening chat...')}
                                theme={theme}
                                language={language}
                            />
                        </TouchableOpacity>
                    </Animated.View>
                )}
            </View>
        );
    }

    return (
        <FlatList
            keyExtractor={(item) => String(item?.id ?? Math.random())}
            data={dataToShow}
            renderItem={({ item }) => <SwipeToDetailItem item={item} />}
            contentContainerStyle={styles.list}
            initialNumToRender={6}
            removeClippedSubviews
        />
    );
}
