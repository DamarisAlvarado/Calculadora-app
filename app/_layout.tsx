import { useFonts } from 'expo-font'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { View } from 'react-native'
import { globalStyles } from '../styles/global-style'

const RootLayout = () => {
  const [loaded] = useFonts ({
    Min1Font : require('../assets/fonts/Font1.otf'),
  });

  if (!loaded) {
    return null; 
  }
  return (
    <View style={globalStyles.Background}>
      <Slot/>
      <StatusBar style='light'/>
  </View>
  )
}

export default RootLayout

