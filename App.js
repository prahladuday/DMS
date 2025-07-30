import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import YouTubePlayer from './src/screens/youtubescreen';
import Icon from 'react-native-vector-icons/FontAwesome5';

const App = () => {
  const [showPlayer, setShowPlayer] = useState(false);

  const handlePress = () => {
    setShowPlayer(true);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* header with Yt icon */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>=</Text>
        <TouchableOpacity onPress={handlePress}>
          <Icon name="youtube" size={28} color="#FF0000" solid />
        </TouchableOpacity>
      </View>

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
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  playerContainer: {
    flex: 1,
  },
});

export default App;
