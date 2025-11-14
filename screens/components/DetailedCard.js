import { useContext, useState, useEffect, useRef } from 'react';
import {
    View,
    Alert,
    Text,
    TouchableOpacity,
    Modal,
    ScrollView,
    TouchableWithoutFeedback,
    Animated,
    Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import getHomeStyles from '../styles/Home.styles.js';
import { ThemeContext } from '../../context/ThemeContext.js';
import { LanguageContext } from '../../context/LanguageContext.js';
import ContactActions from './ContactActions.js';
import ExpiryClock from './ExpiryClock.js';
export default function DetailedCard({ item, isSaved, toggleSave, setCurrentDetailedView }) {
    const { theme } = useContext(ThemeContext);
    const { language } = useContext(LanguageContext);
    const styles = getHomeStyles(theme);
    const [activeTooltip, setActiveTooltip] = useState(null);
    const [selectedPost, setSelectedPost] = useState(null);
    const [modalType, setModalType] = useState(null); // "details" | "reviews"

    const renderStars = (rating, size) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <Ionicons
                    key={i}
                    name={i <= Math.floor(rating) ? 'star' : 'star-outline'}
                    size={size}
                    color="#ffc400ff"
                    style={{ marginRight: 2 }}
                />
            );
        }
        return stars;
    };

    const opacity = useRef(new Animated.Value(0)).current;
    const animRunning = useRef(false);

    useEffect(() => {
        // Fade in when mounted
        Animated.timing(opacity, {
            toValue: 1,
            duration: 300,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    }, []);

    const closeDetailWithAnimation = () => {
        if (animRunning.current) return;
        animRunning.current = true;
        opacity.setValue(1);

        Animated.timing(opacity, {
            toValue: 0,
            duration: 300,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start(() => {
            setCurrentDetailedView(null);
            animRunning.current = false;
        });
    };


    const tabs = {
        Request: language === 'hi' ? 'अनुरोध' : 'Request',
        Offering: language === 'hi' ? 'सहायता' : 'Offering',
    };

    return (
        <Animated.View style={{ opacity }}>
            <TouchableOpacity
                style={[styles.requestCard]}
                onPress={() => setActiveTooltip(null)}
                activeOpacity={0.9}
            >


                {/* Header */}
                <View style={[styles.cardHeader, { marginBottom: 0 }]}>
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
                            {item.user.charAt(0).toUpperCase()}
                        </Text>
                    </View>

                    <View style={{ flex: 1, flexDirection: 'column' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
                            <Text style={[styles.userName]}>{item.user}</Text>

                            {/* ✅ Verification Badge */}
                            <View style={[styles.verificationWrapper, { marginTop: 10 }]}>
                                <TouchableOpacity
                                    onPress={() =>
                                        setActiveTooltip(activeTooltip === `verify-${item.id}` ? null : `verify-${item.id}`)
                                    }
                                >
                                    <Ionicons
                                        name={item.verified ? 'checkmark-circle' : 'alert-circle-outline'}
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
                                                    borderColor: item.verified ? theme.accent : '#FF9800',
                                                },
                                            ]}
                                        >
                                            <Text
                                                style={[
                                                    styles.tooltipText,
                                                    { color: item.verified ? theme.accent : '#FF9800' },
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

                        <Text style={[styles.aidType, { color: theme.accent }]}>{tabs[item.aidType]}</Text>

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Text style={styles.title}>{item.title}</Text>
                            <TouchableOpacity
                                onPress={() => closeDetailWithAnimation()}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: 8,
                                    zIndex: 5,
                                }}
                                activeOpacity={0.8}
                            >
                                <Ionicons name="eye-off-outline" size={25} color={theme.accent} />
                            </TouchableOpacity>
                        </View>

                    </View>
                </View>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                        setSelectedPost(item);
                        setModalType('details');
                    }}
                >
                    <Text
                        style={[styles.message]}
                        numberOfLines={3}
                        ellipsizeMode="tail"
                    >
                        {item.message}
                    </Text>

                </TouchableOpacity>

                <ExpiryClock
                    theme={theme}
                    language={language}
                    expiryDate={item.expiryDate}
                />

                <ContactActions
                    theme={theme}
                    language={language}
                />

                {/* Reviews - Opens REVIEWS modal */}
                <View
                    style={[styles.reviewContainer]}
                >
                    <TouchableOpacity
                        style={styles.seeReviewsButton}
                        onPress={() => {
                            setSelectedPost(item);
                            setModalType('reviews');
                        }}
                    >
                        <Text style={{ fontWeight: 600, color: theme.secondaryText }}>{language === 'hi' ? 'राय देखें >>' : 'See Reviews >>'}</Text>
                    </TouchableOpacity>
                    <View style={styles.reviewHeader}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                            <Text style={{ color: theme.secondaryText, fontWeight: 700 }}>
                                {language === 'hi'
                                    ? `${item?.user} के काम की राय`
                                    : `Public Reviews of ${item?.user}'s Work`}

                            </Text>

                            {/* 👍 Likes & 👎 Dislikes */}
                            <View style={styles.reactionRow}>
                                {/* 👍 Likes */}
                                <View style={[styles.tooltipWrapper, { marginRight: 0 }]}>
                                    <TouchableOpacity
                                        style={styles.reactionItem}
                                        onPress={() =>
                                            setActiveTooltip(activeTooltip === `like-${item.id}` ? null : `like-${item.id}`)
                                        }
                                    >
                                        <Ionicons name="thumbs-up" size={20} color='#46cd4dff' />
                                        <Text style={[styles.reactionText, { color: theme.secondaryText }]}>
                                            {item.likes}
                                        </Text>
                                    </TouchableOpacity>

                                    {activeTooltip === `like-${item.id}` && (
                                        <View style={styles.tooltipContainer}>
                                            <View style={[styles.tooltipBox, { backgroundColor: theme.card, borderColor: theme.accent }]}>
                                                <Text style={[styles.tooltipText, { color: theme.accent }]}>
                                                    {language === 'hi'
                                                        ? `${item.likes} लोगों को ${item.user} का काम पसंद आया`
                                                        : `${item.likes} people liked ${item.user}'s work`}
                                                </Text>
                                            </View>
                                        </View>
                                    )}
                                </View>

                                {/* 👎 Dislikes */}
                                <View style={styles.tooltipWrapper}>
                                    <TouchableOpacity
                                        style={styles.reactionItem}
                                        onPress={() =>
                                            setActiveTooltip(activeTooltip === `dislike-${item.id}` ? null : `dislike-${item.id}`)
                                        }
                                    >
                                        <Ionicons name="thumbs-down" size={20} color='#ff6262ff' />
                                        <Text style={[styles.reactionText, { color: theme.secondaryText }]}>
                                            {item.dislikes}
                                        </Text>
                                    </TouchableOpacity>

                                    {activeTooltip === `dislike-${item.id}` && (
                                        <View style={styles.tooltipContainer}>
                                            <View style={styles.tooltipArrow} />
                                            <View style={[styles.tooltipBox, { backgroundColor: theme.card, borderColor: theme.accent }]}>
                                                <Text style={[styles.tooltipText, { color: theme.accent }]}>
                                                    {language === 'hi'
                                                        ? `${item.dislikes} लोगों को ${item.user} का काम पसंद नहीं आया`
                                                        : `${item.dislikes} people disliked ${item.user}'s work`}
                                                </Text>
                                            </View>
                                        </View>
                                    )}
                                </View>

                                {/* ⚠️ Reports */}
                                <View style={[styles.tooltipWrapper, { marginLeft: 0 }]}>
                                    <TouchableOpacity
                                        style={[styles.reactionItem, { gap: 3, marginRight: 0 }]}
                                        onPress={() =>
                                            setActiveTooltip(activeTooltip === `report-${item.id}` ? null : `report-${item.id}`)
                                        }
                                    >
                                        <Ionicons name="alert-circle" size={20} color='#ffa742ff' />
                                        <Text style={[styles.reactionText, { color: theme.secondaryText }]}>
                                            {item.reports || 3}
                                        </Text>
                                    </TouchableOpacity>

                                    {activeTooltip === `report-${item.id}` && (
                                        <View style={styles.tooltipContainer}>
                                            <View style={styles.tooltipArrow} />
                                            <View style={[styles.tooltipBox, { backgroundColor: theme.card, borderColor: theme.accent }]}>
                                                <Text style={[styles.tooltipText, { color: theme.accent }]}>
                                                    {language === 'hi'
                                                        ? `${item.reports || 3} लोगों ने ${item.user} की पोस्ट की रिपोर्ट की`
                                                        : `${item.reports || 3} users reported ${item.user}'s post`}
                                                </Text>
                                            </View>
                                        </View>
                                    )}
                                </View>
                            </View>

                        </View>
                        <View style={styles.infoRow}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                {renderStars(item.averageRating, 18)}
                                <Text style={[styles.ratingText, { color: theme.secondaryText }]}>
                                    {item.averageRating}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>


            </TouchableOpacity>
            <Modal
                visible={!!selectedPost}
                animationType="fade"
                transparent={true}
                statusBarTranslucent={true}
                onRequestClose={() => setSelectedPost(null)}
            >
                <View style={styles.modalBackdrop}>
                    <TouchableWithoutFeedback onPress={() => setSelectedPost(null)}>
                        <View style={styles.modalBackgroundTouchable} />
                    </TouchableWithoutFeedback>

                    <View style={[styles.modalContainer, { backgroundColor: theme.surface }]}>
                        {modalType === 'details' && (
                            <>
                                <Text style={[styles.modalTitle, { color: theme.text, paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: theme.border }]}>
                                    {selectedPost?.title}
                                </Text>
                                <ScrollView style={styles.modalScroll}>
                                    <Text style={[{ color: theme.secondaryText, fontSize: 15, fontWeight: 500, lineHeight: 22 }]}>
                                        {selectedPost?.message}
                                    </Text>
                                </ScrollView>
                            </>
                        )}

                        {modalType === 'reviews' && (
                            <>
                                <Text style={[styles.modalTitle, { color: theme.text, paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: theme.border }]}>
                                    {language === 'hi' ? `${selectedPost?.user} पर लोगों की राय` : `${selectedPost?.user}'s Reviews`}

                                </Text>
                                <ScrollView style={styles.modalScroll}>
                                    {selectedPost?.reviews.map((rev, idx) => (
                                        <View key={idx} style={styles.modalReviewBox}>

                                            {/* Model name and Rating*/}
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                                <Text style={[styles.modalReviewName, { color: theme.text }]}>
                                                    {rev.name}
                                                </Text>
                                                <View style={styles.infoRow}>
                                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                        {renderStars(rev.rating, 13)}
                                                        <Text style={{ color: theme.secondaryText, fontSize: 14, marginLeft: 4 }}>
                                                            {rev.rating}
                                                        </Text>
                                                    </View>
                                                </View>
                                            </View>

                                            <Text style={[styles.modalReviewText, { color: theme.secondaryText }]}>
                                                {rev.comment}
                                            </Text>
                                        </View>
                                    ))}
                                </ScrollView>
                            </>
                        )}
                    </View>
                </View>
            </Modal>
        </Animated.View>

    )
}