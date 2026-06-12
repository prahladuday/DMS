import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
} from 'react-native';
import axios from 'axios';
import { WebView } from 'react-native-webview';

const App = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [videos, setVideos] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef(null);

  const API_KEY = 'AIzaSyACPDTy4dNlxXsfGzTkDwKZ5GXnpsOeDCI'; // Replace with your API key

  const blockedWords = [
    'sex', 'porn', 'nude', 'xxx', 'kiss', 'hot', 'adult',
    'bikini', 'boobs', 'dirty', 'naked', 'bed', 'lips',
    'fuck', 'nipple', 'ass', 'dick', 'pussy'
  ];

  const isCleanContent = (text) => {
    const lower = text.toLowerCase();
    return !blockedWords.some(word => lower.includes(word));
  };

  const fetchTrendingVideos = async () => {
    try {
      const response = await axios.get('https://www.googleapis.com/youtube/v3/videos', {
        params: {
          key: API_KEY,
          part: 'snippet',
          chart: 'mostPopular',
          regionCode: 'IN',
          maxResults: 10,
        },
      });

      const cleanVideos = response.data.items.filter(
        (item) =>
          isCleanContent(item.snippet.title) &&
          isCleanContent(item.snippet.description)
      );

      setVideos(cleanVideos);
    } catch (error) {
      console.error('Trending API error:', error);
      Alert.alert('Error', 'Could not load trending videos.');
    }
  };

  const searchVideos = async () => {
    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) {
      Alert.alert('Please enter a search term');
      return;
    }

    if (!isCleanContent(trimmedQuery)) {
      Alert.alert('Inappropriate search', 'Your search contains blocked or vulgar words.');
      return;
    }

    try {
      const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          key: API_KEY,
          q: trimmedQuery,
          part: 'snippet',
          maxResults: 10,
          type: 'video',
          safeSearch: 'strict',
        },
      });

      const cleanVideos = response.data.items.filter(
        (item) =>
          isCleanContent(item.snippet.title) &&
          isCleanContent(item.snippet.description)
      );

      setVideos(cleanVideos);
    } catch (error) {
      console.error('YouTube API error:', error);
      Alert.alert('YouTube API Error', error?.response?.data?.error?.message || 'Something went wrong');
    }
  };

  const handleOpenModal = () => {
    setModalVisible(true);
    setTimeout(() => inputRef.current?.focus(), 100);

    fetchTrendingVideos().catch((error) => {
      console.error('Trending fetch failed:', error);
      Alert.alert('Warning', 'Could not load trending videos.');
    });
  };

  const renderVideo = ({ item }) => {
    const videoId = item.id.videoId || item.id;
    return (
      <View style={styles.videoCard}>
        <Text style={styles.videoTitle}>{item.snippet.title}</Text>
        <WebView
          style={styles.videoPlayer}
          javaScriptEnabled
          source={{ uri: `https://www.youtube.com/embed/${videoId}` }}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>YouTube</Text>
        <TouchableOpacity onPress={handleOpenModal}>
          <Text style={{ fontSize: 22 }}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {['All', 'Music', 'Mixes', 'Indian pop music', 'T-Series'].map((item, index) => (
          <TouchableOpacity key={index} style={styles.categoryButton}>
            <Text style={styles.categoryText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Videos List */}
      <FlatList
        data={videos}
        renderItem={renderVideo}
        keyExtractor={(item) => item.id.videoId || item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Bottom Tabs */}
      <View style={styles.bottomTabs}>
        <Text style={styles.tab}>Home</Text>
        <Text style={styles.tab}>Shorts</Text>
        <Text style={styles.tab}>＋ </Text>
        <Text style={styles.tab}>Subscriptions</Text>
        <Text style={styles.tab}>You</Text>
      </View>

      {/* Search Modal */}
      <Modal visible={modalVisible} animationType="slide">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          {/* Search Header */}
          <View style={styles.modalHeader}>
            <TextInput
              ref={inputRef}
              placeholder="Search YouTube"
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={searchVideos}
              style={styles.modalSearchInput}
            />
            <TouchableOpacity onPress={searchVideos} style={styles.modalSearchButton}>
              <Text style={{ color: '#fff' }}>🔍</Text>
            </TouchableOpacity>
          </View>

          {/* Results */}
          <FlatList
            data={videos}
            renderItem={renderVideo}
            keyExtractor={(item) => item.id.videoId || item.id}
            contentContainerStyle={{ paddingBottom: 100 }}
          />

          {/* Close */}
          <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setModalVisible(false)}>
            <Text style={styles.modalCloseText}>Close</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 0.5, borderColor: '#ccc'
  },
  logo: { fontSize: 20, fontWeight: 'bold', color: 'red' },
  categories: { paddingVertical: 10, borderBottomWidth: 0.5, borderColor: '#ccc' },
  categoryButton: {
    backgroundColor: '#eee',
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 5,
    borderRadius: 20
  },
  categoryText: { fontSize: 14 },
  videoCard: { marginVertical: 10, paddingHorizontal: 16 },
  videoTitle: { fontWeight: 'bold', marginBottom: 5 },
  videoPlayer: { height: 200 },
  bottomTabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 60,
    borderTopWidth: 0.5,
    borderColor: '#ccc',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff'
  },
  tab: { fontSize: 12 },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
    backgroundColor: '#fff'
  },
  modalSearchInput: {
    flex: 1,
    height: 40,
    backgroundColor: '#f1f1f1',
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 14
  },
  modalSearchButton: {
    marginLeft: 8,
    backgroundColor: '#E5241B',
    padding: 10,
    borderRadius: 20
  },
  modalCloseBtn: {
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
    padding: 10
  },
  modalCloseText: {
    fontSize: 16,
    color: '#E5241B'
  }
});

export default App;
