import { globalStyles } from '@/styles/global-style';
import React from 'react';
import { Text, TextProps } from 'react-native';

interface Props extends TextProps { 
    variants?:'Primario' | 'Secundario'  ;
}

const themeText = ({children , variants ,...res}: Props) => {
  return (
      <Text style={[
        {color:'white' },
        variants === 'Primario' && globalStyles.principal,
        variants === 'Secundario' && globalStyles.RestPrincipal,
    ]} numberOfLines={1} adjustsFontSizeToFit
    
    {...res}>{children}</Text>
  )
}

export default themeText