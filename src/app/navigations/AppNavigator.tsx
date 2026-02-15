// src/app/navigations/AppNavigator.tsx
import { NavigationContainer } from '@react-navigation/native';;
import AuthStack from './AuthStack';
import { useAuthStore } from '../../auth/store/store';
import CloudSnapStack from './CloudSnapStack';
import { useEffect } from 'react';

export default function AppNavigator() {
  const { user } = useAuthStore();
  useEffect (()=> {
    console.log(user);
  }, [user])
  return (
    <NavigationContainer>
      {user == null ? <AuthStack /> : <CloudSnapStack/>}
    </NavigationContainer>
  );
}