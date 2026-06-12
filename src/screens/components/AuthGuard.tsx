import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthGuard = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userId = await AsyncStorage.getItem('UserID');
        const userRole = await AsyncStorage.getItem('UserRole');
        const userRoleId = await AsyncStorage.getItem('UserRoleId');

        if (!userId || !userRole || !userRoleId) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'SignIn' }],
          });
        }
      } catch (error) {
        console.error('Error checking authentication:', error);
      }
    };

    checkAuth();
  }, []);

  return null; // No UI, just logic
};

export default AuthGuard;
