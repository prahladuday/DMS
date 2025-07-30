import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Switch,
} from 'react-native';
import YouTubePlayer from './src/screens/youtubescreen';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from 'react-native-linear-gradient';

const App = () => {
  const [showPlayer, setShowPlayer] = useState(false);
  const [isProFilter, setIsProFilter] = useState(false);

  const handlePress = () => {
    setShowPlayer(true);
  };

  const toggleProFilter = () => setIsProFilter((prev) => !prev);

  return (
    <SafeAreaView style={{ flex: 1 }}>

      {/* filter toggle */}
      <View style={styles.proFilterRow}>

        <Text style={styles.proFilterLabel}>Pro Filter</Text>
        <Switch
          value={isProFilter}
          onValueChange={toggleProFilter}
          thumbColor={isProFilter ? '#ff9800' : '#ccc'}
          trackColor={{ false: '#eee', true: '#ffd600' }}
        />
      </View>
      <Text style={styles.proFilterState}>
        Pro Filter is {isProFilter ? 'ON' : 'OFF'}
      </Text>

      {/* icons */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginVertical: 12, gap: 24 }}>
        <TouchableOpacity onPress={handlePress} style={{ borderRadius: 24, padding: 6, backgroundColor: '#fff', elevation: 3, shadowColor: '#000', shadowOpacity: 0.12, shadowOffset: { width: 0, height: 1 }, marginHorizontal: 4 }}>
          <FontAwesome5 name="youtube" size={40} color="#FF0000" solid />
        </TouchableOpacity>
        <View style={{ borderRadius: 24, padding: 6, backgroundColor: '#fff', elevation: 3, shadowColor: '#000', shadowOpacity: 0.12, shadowOffset: { width: 0, height: 1 }, marginHorizontal: 4 }}>
          <FontAwesome5 name="instagram" size={40} color="#C13584" brand />
        </View>
        <View style={{ borderRadius: 24, padding: 6, backgroundColor: '#fff', elevation: 3, shadowColor: '#000', shadowOpacity: 0.12, shadowOffset: { width: 0, height: 1 }, marginHorizontal: 4 }}>
          <FontAwesome5 name="facebook-f" size={40} color="#1877F3" brand />
        </View>
      </View>
      {/* <View style={styles.navBar}>
        <TouchableOpacity onPress={handlePress} style={styles.iconButton}>
          <Icon name="youtube" size={28} color="#FF0000" solid />
        </TouchableOpacity>
      </View> */}

      {/* yt player when icon is clicked */}
      {showPlayer && (
        <View style={styles.playerContainer}>
          <YouTubePlayer />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    margin: 16,
    borderRadius: 18,
    overflow: 'hidden', 
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  headerGradient: {
    paddingHorizontal: 32,
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.18)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 4,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  iconButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
  },
  playerContainer: {
    flex: 1,
  },
  proFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 2,
    gap: 12,
  },
  proFilterLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ff9800',
    marginRight: 8,
  },
  proFilterState: {
    textAlign: 'center',
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
  },
});

export default App;