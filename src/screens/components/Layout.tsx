import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import Header from './Header'; 

const Layout = ({ children, title, onBack, onNotification, onProfile }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Header
        title={title}
        onBack={onBack}
        onNotification={onNotification}
        onProfile={onProfile}
      />
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingBottom: 0, // no extra space needed if native tab is used
  },
});

export default Layout;
