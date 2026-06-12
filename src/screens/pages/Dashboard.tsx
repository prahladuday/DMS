import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  ImageBackground,
} from 'react-native';
import Theme from '../../assets/css/Theme';
import CustomBottomTabs from '../components/CustomBottomTabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';
// import UsageDashboard from '../components/UsageDashboard';
// import LineChart from '../components/LineChart';

const socialPlatforms = [
  {
    name: 'Facebook',
    icon: require('../../assets/img/icons/facebook.png'),
    bgColor: '#4267B2',
  },
  {
    name: 'Instagram',
    icon: require('../../assets/img/icons/Instagram.svg.webp'),
    bgColor: '#C13584',
  },
  {
    name: 'YouTube',
    icon: require('../../assets/img/icons/YouTube.svg.webp'),
    bgColor: '#FF0000',
  },
  {
    name: 'Snapchat',
    icon: require('../../assets/img/icons/snapchat.png'),
    bgColor: '#00AFF0',
  },
  {
    name: 'Linkedin',
    icon: require('../../assets/img/icons/linkedin.png'),
    bgColor: '#00AFF0',
  },
];

const Dashboard = () => {
  return (
    <ImageBackground
      source={Theme.images.background}
      resizeMode="cover"
      style={{ flex: 1 }}
    >
      <Header
        onBack={() => console.log('Back pressed')}
        onNotification={() => console.log('Notification clicked')}
        onProfile={() => console.log('Profile clicked')}
        title="Dashboard"
      />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingText}>Welcome back, 1</Text>
            <Text style={styles.userName}>Social Media Manager</Text>
          </View>
          <View style={styles.headerIcons}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="#fff"
              style={styles.bellIcon}
            />
            <MaterialCommunityIcons
              name="account-circle"
              size={36}
              color="#fff"
              style={styles.profileImage}
            />
          </View>
        </View>

        {/* Overview Card */}
        <View style={styles.hotelCard}>
          <View style={styles.hotelInfo}>
            <MaterialCommunityIcons
              name="account-multiple"
              size={50}
              color="#fff"
            />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.hotelName}>All Platforms Linked</Text>
              <Text style={styles.hotelAddress}>
                Manage posts, insights & messages
              </Text>
            </View>
          </View>
          <View style={styles.bookingDetails}>
            <View>
              <Text style={styles.bookingLabel}>LINKED</Text>
              <Text style={styles.bookingDate}>5 Platforms</Text>
            </View>
            <View>
              <Text style={styles.bookingLabel}>ACTIVE CAMPAIGNS</Text>
              <Text style={styles.bookingDate}>3</Text>
            </View>
            <View>
              <Text style={styles.bookingLabel}>DRAFTS</Text>
              <Text style={styles.bookingDate}>7</Text>
            </View>
          </View>
        </View>

        {/* Uncomment if you want usage graphs */}
        {/*
        <View style={styles.socialCardGrid}>
          <View style={styles.cardGraph}>
            <UsageDashboard />
          </View>
          <View style={{ width: '28%' }}>
            <View style={styles.legendRow}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#1877F2' }]} />
                <Text style={styles.legendLabel}>Facebook</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#E1306C' }]} />
                <Text style={styles.legendLabel}>Instagram</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#FF0000' }]} />
                <Text style={styles.legendLabel}>YouTube</Text>
              </View>
            </View>
          </View>
        </View>
        */}

        {/* Feature Menu - optional */}
        {/*
        <View style={styles.iconMenu}>
          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="calendar-clock" size={40} color="#fff" />
            <Text style={styles.menuLabel}>Schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="poll" size={40} color="#fff" />
            <Text style={styles.menuLabel}>Analytics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="comment-multiple" size={40} color="#fff" />
            <Text style={styles.menuLabel}>Messages</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="eye-outline" size={40} color="#fff" />
            <Text style={styles.menuLabel}>Monitor</Text>
          </TouchableOpacity>
        </View>
        */}

        {/* Social Cards */}
        <View style={styles.socialCardGrid}>
          {socialPlatforms.map((platform, index) => (
            <TouchableOpacity key={index} style={styles.card}>
              <Image
                source={platform.icon}
                style={styles.icon}
                resizeMode="contain"
              />
              <Text style={styles.cardText}>{platform.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* <CustomBottomTabs /> */}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  greetingText: {
    color: '#ffffff',
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 5,
  },
  userName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bellIcon: {
    marginRight: 10,
  },
  profileImage: {},
  hotelCard: {
    backgroundColor: Theme.colors.cardbg,
    borderRadius: Theme.spacing.borderRadius,
    padding: 20,
    marginBottom: 20,
    width: '100%',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  hotelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  hotelName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hotelAddress: {
    color: '#ffffff',
    fontSize: 12,
    opacity: 0.8,
  },
  bookingDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bookingLabel: {
    color: '#ffffff',
    fontSize: 10,
    opacity: 0.6,
  },
  bookingDate: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  iconMenu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    width: '100%',
  },
  menuItem: {
    alignItems: 'center',
    width: '22%',
  },
  menuLabel: {
    color: '#ffffff',
    fontSize: 10,
    textAlign: 'center',
  },
  socialCardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  card: {
    width: '48%',
    height: 130,
    borderRadius: Theme.spacing.cardRadius,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: Theme.colors.cardbg,
    padding: Theme.spacing.padding,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: Theme.colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
  cardText: {
    color: Theme.colors.white,
    fontSize: Theme.fonts.size.label,
    fontWeight: Theme.fonts.weight.bold,
  },
  legendRow: {
    gap: 15,
    marginTop: 10,
    width: 300,
    height: 200,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 14,
    color: 'white',
  },
  cardGraph: {
    width: '68%',
    borderRadius: Theme.spacing.cardRadius,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: Theme.colors.cardbg,
    padding: Theme.spacing.padding,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: Theme.colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
});

export default Dashboard;
