import React, { useEffect } from 'react';
import { View, Image, StyleSheet, SafeAreaView, ActivityIndicator, Text } from 'react-native';
import { Colors } from '../../constants/Colors';

const SplashScreen = ({ navigation }: any) => {
  useEffect(() => {
    // Navigate to Login after 2.5 seconds
    const timer = setTimeout(() => {
      navigation.replace('Auth');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={require('../../../assets/images/appicon.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>NAMMA PLATFORM</Text>
        <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD', // Light Blue background
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.primary,
    letterSpacing: 2,
    marginBottom: 30,
  },
  loader: {
    marginTop: 20,
  },
});

export default SplashScreen;
