import React, {useEffect} from 'react';
import {View, StyleSheet, StatusBar, Image} from 'react-native';
import LottieView from 'lottie-react-native';
import {Text, useTheme} from 'react-native-paper';
import {useAuth} from '../context/AuthContext';

export const SplashScreen = () => {
  const {completeSplash} = useAuth();
  const theme = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => completeSplash(), 2400);
    return () => clearTimeout(timer);
  }, [completeSplash]);

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.primary}]}>
      <StatusBar translucent backgroundColor="transparent" />
      <View style={styles.lottieWrap}>
        <LottieView source={require('../../assets/lottie/ksit_splash.json')} autoPlay loop style={styles.lottie}/>
      </View>
      <Text variant="headlineMedium" style={styles.title}>KSIT AR Campus Explorer</Text>
      <Text variant="bodyMedium" style={styles.subtitle}>Immerse yourself in the future of campus navigation.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container:{flex:1,alignItems:'center',justifyContent:'center',paddingHorizontal:24},
  lottieWrap:{width:220,height:220,backgroundColor:'#ffffff',borderRadius:30,alignItems:'center',justifyContent:'center',elevation:8,marginBottom:18},
  lottie:{width:200,height:200},
  title:{color:'#fff',marginTop:8,textAlign:'center'},
  subtitle:{color:'#e6f3ff',marginTop:8,textAlign:'center'},
});
export default SplashScreen;
