import { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import * as NavigationBar from 'expo-navigation-bar';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles/Onboarding.styles';

const slides = [
  { key: 'one', title: 'Bolt It. Get Help.', text: 'Dog to walk? Box to lift? Ride to work? Bolt it.', icon: 'flash-outline' },
  { key: 'two', title: 'You Set the Range', text: 'Slide 1–100km. Only your zone sees it.', icon: 'navigate-outline' },
  { key: 'three', title: 'Write. Tap AI. Bolt.', text: 'Type rough. Tap “AI Retouch”. Bolt in 5 sec.', icon: 'sparkles-outline' },
  { key: 'four', title: 'See. Respond. Help.', text: 'Nearby bolts pop up. Accept, help, get rated.', icon: 'people-outline' },
  { key: 'five', title: 'Ratings + Chat.', text: 'See ratings & reviews. Chat before accept.', icon: 'chatbubbles-outline' },
  { key: 'six', title: 'Bolt. Trust. Thrive.', text: 'Fast help. Real trust. Stronger community.', icon: 'heart-outline' },
];

export default function Onboarding({ onDone }) {
  const animationRefs = useRef(slides.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden');
    //NavigationBar.setBehaviorAsync('overlay-swipe');
  }, []);

  // ADD THIS: Animate first slide on mount
  useEffect(() => {
    handleSlideChange(0);
  }, []);

  const handleSlideChange = (index) => {
    animationRefs.forEach((anim, i) => {
      anim.setValue(i === index ? 0 : 1);
    });

    Animated.timing(animationRefs[index], {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const renderItem = ({ item, index }) => {
    const pulse = animationRefs[index].interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 1.1, 1],
    });

    const titleOpacity = animationRefs[index].interpolate({
      inputRange: [0, 0.4, 1],
      outputRange: [0, 0, 1],
    });

    const scale = animationRefs[index].interpolate({
      inputRange: [0, 1],
      outputRange: [0.8, 1],
    });

    const opacity = animationRefs[index].interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    });

    const translateY = animationRefs[index].interpolate({
      inputRange: [0, 1],
      outputRange: [30, 0],
    });

    return (
      <View style={styles.slide}>
        <Animated.View
          style={{
            opacity,
            transform: [{ scale: pulse }, { translateY }],
            marginBottom: 20,
          }}
        >
          <Ionicons name={item.icon} size={70} color="#6C5CE7" />
        </Animated.View>

        <Animated.View style={{ opacity: titleOpacity }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.text}>{item.text}</Text>
        </Animated.View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, paddingBottom: 10, backgroundColor: '#f4f3ff' }}>
      <AppIntroSlider
        renderItem={renderItem}
        data={slides}
        onDone={onDone}
        showSkipButton
        onSkip={onDone}
        onSlideChange={handleSlideChange}
        renderSkipButton={() => <Text style={styles.skip}>Skip</Text>}
        renderDoneButton={() => <Text style={styles.done}>Done</Text>}
        renderNextButton={() => <Text style={styles.next}>Next</Text>}
        dotStyle={styles.dot}
        activeDotStyle={styles.activeDot}
      />
    </View>
  );
}