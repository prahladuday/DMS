import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
  Text,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Theme from '../../assets/css/Theme';

const { width } = Dimensions.get('window');
const TAB_BAR_HEIGHT = 70;

const CustomBottomTabs = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Get the current screen name
  const currentRoute = route.name;

  const handleTabPress = (screenName) => {
    if (currentRoute !== screenName) {
      navigation.navigate(screenName);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>

        {/* Home Tab */}
        <View style={styles.tab}>
          <TouchableOpacity onPress={() => handleTabPress('Home')}>
            <Ionicons
              name={currentRoute === 'Home' ? 'home' : 'home-outline'}
              size={24}
              color={currentRoute === 'Home' ? Theme.colors.primary : '#888'}
              style={styles.icon}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: currentRoute === 'Home' ? Theme.colors.primary : '#888' },
              ]}
            >
              Home
            </Text>
          </TouchableOpacity>
        </View>

        {/* Product Tab */}
        <View style={styles.tab}>
          <TouchableOpacity onPress={() => handleTabPress('Product')}>
            <Ionicons
              name={currentRoute === 'Product' ? 'pricetag' : 'pricetag-outline'}
              size={24}
              color={currentRoute === 'Product' ? Theme.colors.primary : '#888'}
              style={styles.icon}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: currentRoute === 'Product' ? Theme.colors.primary : '#888' },
              ]}
            >
              Product
            </Text>
          </TouchableOpacity>
        </View>

        {/* Inventory Tab */}
        <View style={styles.tab}>
          <TouchableOpacity onPress={() => handleTabPress('Inventory')}>
            <Ionicons
              name={currentRoute === 'Inventory' ? 'cube' : 'cube-outline'}
              size={24}
              color={currentRoute === 'Inventory' ? Theme.colors.primary : '#888'}
              style={styles.icon}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: currentRoute === 'Inventory' ? Theme.colors.primary : '#888' },
              ]}
            >
              Inventory
            </Text>
          </TouchableOpacity>
        </View>

        {/* Profile Tab */}
        <View style={styles.tab}>
          <TouchableOpacity onPress={() => handleTabPress('ProfileScreen')}>
            <Ionicons
              name={currentRoute === 'ProfileScreen' ? 'person' : 'person-outline'}
              size={24}
              color={currentRoute === 'ProfileScreen' ? Theme.colors.primary : '#888'}
              style={styles.icon}
            />
            <Text
              style={[
                styles.tabLabel,
                {
                  color:
                    currentRoute === 'ProfileScreen'
                      ? Theme.colors.primary
                      : '#888',
                },
              ]}
            >
              Order's
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
};

export default CustomBottomTabs;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width,
    height: TAB_BAR_HEIGHT,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    zIndex: 10,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width,
    height: TAB_BAR_HEIGHT,
    paddingBottom: Platform.OS === 'ios' ? 10 : 0,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginBottom: 3,
    textAlign: 'center',
  },
  tabLabel: {
    fontSize: 12,
  },
});
