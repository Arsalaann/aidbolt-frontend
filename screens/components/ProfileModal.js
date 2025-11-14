import { useState, useEffect, useContext } from 'react';
import { Modal, View, Text, TouchableOpacity, Animated } from 'react-native';
import { ThemeContext } from '../../context/ThemeContext';
import { LanguageContext } from '../../context/LanguageContext';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileModal({ visible, onClose, navigation }) {
    const [slideAnim] = useState(new Animated.Value(-300));
    const [showModal, setShowModal] = useState(visible); // 👈 control internal visibility
    const [showThemeOptions, setShowThemeOptions] = useState(false);
     const [showLanguageOptions, setShowLanguageOptions] = useState(false);

    const { theme, themeMode, toggleTheme } = useContext(ThemeContext);
    const { language, setLanguage } = useContext(LanguageContext);
    const t = (en, hi) => (language === 'hi' ? hi : en);

    useEffect(() => {
        if (visible) {
            setShowModal(true);
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: -300,
                duration: 300,
                useNativeDriver: true,
            }).start(() => {
                // 👇 wait until animation ends before hiding modal
                setShowModal(false);
            });
        }
    }, [visible]);

    if (!showModal) return null; // only unmount after animation finishes

    return (
        <Modal transparent visible={showModal} animationType="none" statusBarTranslucent>
            <TouchableOpacity
                activeOpacity={1}
                onPress={onClose}
                style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => { }}
                    style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '50%' }}
                >
                    <Animated.View
                        style={{
                            flex: 1,
                            backgroundColor: theme.surface,
                            paddingLeft: 10,
                            paddingTop: 60,
                            transform: [{ translateX: slideAnim }],
                            borderRightWidth: 1,
                            borderRightColor: theme.border,
                        }}
                    >
                        {/* Profile Header */}
                        <View
                            style={{
                                flexDirection: 'row',
                                marginBottom: 40,
                                gap: 10,
                                alignItems: 'center',
                            }}
                        >
                            <View
                                style={{
                                    padding: 5,
                                    borderColor: theme.accent,
                                    borderWidth: 2,
                                    borderRadius: 20,
                                }}
                            >
                                <Ionicons name="person-outline" size={23} color={theme.accent} />
                            </View>
                            <Text style={{ color: theme.accent, fontSize: 18, fontWeight: '800' }}>
                                John Doe
                            </Text>
                        </View>

                        {/* Top Links */}
                        <TouchableOpacity
                            onPress={() => { onClose(); navigation.navigate('SavedBolts') }}
                            style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15, gap: 10 }}
                        >
                            <Ionicons name="bookmark-outline" size={22} color={theme.text} />
                            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>
                                {t('Saved Bolts', 'सेव्ड बोल्ट्स')}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => {
                                onClose();
                                navigation.navigate('MyBolts');
                            }}
                            style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
                        >
                            <Ionicons name="list-outline" size={22} color={theme.text} />
                            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>
                                {t('My Bolts', 'मेरे बोल्ट्स')}
                            </Text>
                        </TouchableOpacity>

                        {/* Divider */}
                        <View
                            style={{
                                borderBottomWidth: 0.5,
                                borderBottomColor: theme.secondaryText,
                                marginVertical: 20,
                            }}
                        />

                        {/* Bottom Links */}
                        <TouchableOpacity
                            onPress={() => {
                                onClose();
                                navigation.navigate('ChangeName');
                            }}
                            style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15, gap: 10 }}
                        >
                            <Ionicons name="create-outline" size={22} color={theme.text} />
                            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>
                                {t('Change Name', 'नाम बदलें')}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => {
                                onClose();
                                navigation.navigate('ChangeNumber');
                            }}
                            style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
                        >
                            <Ionicons name="call-outline" size={22} color={theme.text} />
                            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>
                                {t('Change Number', 'नंबर बदलें')}
                            </Text>
                        </TouchableOpacity>

                        {/* Divider */}
                        <View
                            style={{
                                borderBottomWidth: 0.5,
                                borderBottomColor: theme.secondaryText,
                                marginVertical: 20,
                            }}
                        />

                        {/* Language Option */}
                        <TouchableOpacity
                            onPress={() => setShowLanguageOptions((prev) => !prev)}
                            style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 15 }}
                        >
                            <Ionicons name="language-outline" size={22} color={theme.text} />
                            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>
                                {t('Language', 'भाषा')}
                            </Text>
                            <Ionicons
                                name={showLanguageOptions ? 'chevron-up-outline' : 'chevron-down-outline'}
                                size={18}
                                color={theme.secondaryText}
                                style={{ marginLeft: 'auto', marginRight: 10 }}
                            />
                        </TouchableOpacity>

                        {showLanguageOptions && (
                            <View style={{ marginLeft: 30, marginBottom: 15 }}>
                                {['en', 'hi'].map((lang) => (
                                    <TouchableOpacity
                                        key={lang}
                                        onPress={() => { setLanguage(lang); onClose() }}
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            marginBottom: 10,
                                            gap: 10,
                                        }}
                                    >
                                        <Ionicons
                                            name={
                                                language === lang
                                                    ? 'radio-button-on-outline'
                                                    : 'radio-button-off-outline'
                                            }
                                            size={20}
                                            color={theme.accent}
                                        />
                                        <Text style={{ color: theme.text, fontSize: 16, fontWeight: 500 }}>
                                            {lang === 'en' ? 'English' : 'हिन्दी'}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {/* Theme Option */}
                        <TouchableOpacity
                            onPress={() => setShowThemeOptions((prev) => !prev)}
                            style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 }}
                        >
                            <Ionicons name="color-palette-outline" size={22} color={theme.text} />
                            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>
                                {t('Theme', 'थीम')}
                            </Text>
                            <Ionicons
                                name={showThemeOptions ? 'chevron-up-outline' : 'chevron-down-outline'}
                                size={18}
                                color={theme.secondaryText}
                                style={{ marginLeft: 'auto', marginRight: 10 }}
                            />
                        </TouchableOpacity>

                        {showThemeOptions && (
                            <View style={{ marginLeft: 30 }}>
                                {['light', 'dark'].map((mode) => (
                                    <TouchableOpacity
                                        key={mode}
                                        onPress={() => {
                                            if (mode !== themeMode) {
                                                toggleTheme();
                                                onClose();
                                            }
                                        }}
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            marginBottom: 10,
                                            gap: 10,
                                        }}
                                    >
                                        <Ionicons
                                            name={
                                                themeMode === mode
                                                    ? 'radio-button-on-outline'
                                                    : 'radio-button-off-outline'
                                            }
                                            size={20}
                                            color={theme.accent}
                                        />
                                        <Text style={{ color: theme.text, fontSize: 16, fontWeight: 500 }}>
                                            {mode === 'light' ? t('Light', 'हल्का') : t('Dark', 'गहरा')}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                        )}

                        {/* Divider */}
                        <View
                            style={{
                                borderBottomWidth: 0.5,
                                borderBottomColor: theme.secondaryText,
                                marginVertical: 20,
                            }}
                        />

                        <TouchableOpacity
                            onPress={() => {
                                onClose();
                                navigation.navigate('ShareScreen');
                            }}
                            style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15, gap: 10 }}
                        >
                            <Ionicons name="share-outline" size={22} color={theme.text} />
                            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>
                                {t('Share', 'शेयर करें')}
                            </Text>
                        </TouchableOpacity>
                    </Animated.View>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
}
