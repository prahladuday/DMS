import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import Theme from '../../assets/css/Theme';
import { BlurView } from '@react-native-community/blur';

const CallScreen = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={Theme.images.background} // optional background
        style={styles.background}
      >
        {/* Calling Card */}
        <BlurView
          style={styles.callCard}
          blurType="light"
          blurAmount={45}
          reducedTransparencyFallbackColor="white"
        >
          <Image
            source={Theme.images.background} // profile image
            style={styles.profileImage}
          />
          <Text style={styles.name}>Tom Sykes de Reijnders</Text>
          <Text style={styles.status}>Calling....</Text>

          <View style={styles.iconRow}>
            {/* Your call icons go here */}
          </View>
        </BlurView>
      </ImageBackground>
    </View>
  );
};

export default CallScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  callCard: {
    width: '90%',
    borderRadius: 25,
    padding: 25,
    alignItems: 'center',
    // backgroundColor: 'rgba(255, 255, 255, 0.1)',
    // borderColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  status: {
    color: '#eee',
    fontSize: 14,
    marginTop: 4,
  },
  iconRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
});
