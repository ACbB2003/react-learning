//import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
//import { SafeAreaView } from 'react-native-safe-area-context';


/*function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.title}>
            Welcome to&nbsp;Expo
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.code}>
          get started
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title="Try editing"
            hint={<ThemedText type="code">src/app/index.tsx</ThemedText>}
          />
          <HintRow title="Dev tools" hint={getDevMenuHint()} />
          <HintRow
            title="Fresh start"
            hint={<ThemedText type="code">npm run reset-project</ThemedText>}
          />
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
*/

import {
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const otherStatuses = [
  { id: '1', name: 'Arundhoti', time: '10 minutes ago', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', statusText: 'Enjoying the spring breeze! 🌸' },
  { id: '2', name: 'Deb', time: '45 minutes ago', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', statusText: 'Coffee and code.' },
  { id: '3', name: 'সুচিস্মিতা', time: '2 hours ago', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', statusText: 'Cherry blossoms look amazing today! ✨' },
  { id: '4', name: ' অভ্র', time: '3 hours ago', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', statusText: 'Out for a morning walk.' },
  { id: '5', name: 'Olivia ', time: '5 hours ago', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', statusText: 'Weekend vibes 🌷' },
];

export default function Page() {
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800' }}
      resizeMode="cover"
      style={styles.backgroundImage}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Statuses</Text>
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeading}>My Status</Text>
          <View style={styles.statusCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' }}
              style={styles.avatar}
            />
            <View style={styles.statusInfo}>
              <Text style={styles.name}>You</Text>
              <Text style={styles.statusText}>Tap to add status update...</Text>
            </View>
          </View>
        </View>

        <View style={[styles.sectionContainer, { flex: 1 }]}>
          <Text style={styles.sectionHeading}>Recent Updates</Text>
          <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
            {otherStatuses.map((item) => (
              <View key={item.id} style={styles.statusCard}>
                <Image source={{ uri: item.image }} style={styles.avatar} />
                <View style={styles.statusInfo}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.statusText}>{item.statusText}</Text>
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    paddingHorizontal: 16,
  },
  header: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A3B32',
    textAlign: 'center',
  },
  sectionContainer: {
    marginBottom: 15,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6D5C52',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  scrollList: {
    paddingBottom: 20,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#FFB7C5',
  },
  statusInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C221E',
  },
  statusText: {
    fontSize: 14,
    color: '#5C4B43',
    marginTop: 2,
  },
  timeText: {
    fontSize: 11,
    color: '#8C7B73',
    marginTop: 4,
  },
});
//test comment

