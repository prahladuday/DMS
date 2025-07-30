

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const YouTubePlayer = () => {
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }}
        javaScriptEnabled
        domStorageEnabled
        allowsFullscreenVideo
        startInLoadingState
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default YouTubePlayer;
