import { globalStyles } from '@/styles/global-style';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, Text } from 'react-native';


interface Props  {  
    label?: string;
    variants?: 'primary' | 'secondary' | 'tertiary' |'igual' ;
    onpress?: () => void;
    doblesize?: boolean;
}

const themeButton = ({label , variants,onpress,doblesize= false, ...res}: Props) => {
  return (

    <Pressable style={({pressed })=> ({
        ...globalStyles.PressBtn,
         ...(variants === 'igual' ? globalStyles.BtnIgualb : {}),
        opacity: pressed ? 0.6 : 1,
        width: doblesize ? 160 : 70,
    })}
    onPress={ () =>{
      if (onpress) {
        onpress();
      }
      Haptics.selectionAsync();

    }}>
         <Text style={[ globalStyles.BtnText,,
            variants === 'primary' && globalStyles.BtnPrimary,
            variants === 'secondary' && globalStyles.BtnSecondary,
            variants === 'tertiary' && globalStyles.BtnTerciary,
            variants ==='igual' && globalStyles.BtnIgual
         ]}
         >{label}</Text>
    </Pressable>
 
  )
}

export default themeButton