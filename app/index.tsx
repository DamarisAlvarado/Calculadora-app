import ThemeButton from '@/components/themeButton';
import ThemeText from '@/components/themeText';
import { calculadorG } from '@/hooks/CalculadorG';
import { globalStyles } from '@/styles/global-style';
import React from 'react';
import { View } from 'react-native';



const index = () => {


   const{
    formula,
    hacernu,
    eliminar,
    numerosPyN,
    
   } = calculadorG();
  return (
    <View style={globalStyles.Calculadorcontainer}>
      <View>
        <ThemeText variants='Primario'>{formula}</ThemeText>
        <ThemeText variants='Secundario'>{formula}</ThemeText>
      </View>

      <View style={globalStyles.Row}>
        <ThemeButton onpress={eliminar} variants='primary' label='C'/>
        <ThemeButton onpress={numerosPyN} variants='secondary' label='+/-'/>
        <ThemeButton onpress={() => console.log('del')} variants='secondary' label='del'/>
        <ThemeButton onpress={() => console.log('%')} variants='secondary' label='%'/>
      </View>

       <View style={globalStyles.Row}>
        <ThemeButton onpress={() => hacernu('7')} variants='tertiary' label='7'/>
        <ThemeButton onpress={() => hacernu('8')} variants='tertiary' label='8'/>
        <ThemeButton onpress={() => hacernu('9')} variants='tertiary' label='9'/>
        <ThemeButton onpress={() => console.log('x')} variants='secondary' label='x'/>
      </View>

       <View style={globalStyles.Row}>
        <ThemeButton onpress={() => hacernu('4')} variants='tertiary' label='4'/>
        <ThemeButton onpress={() => hacernu('5')} variants='tertiary' label='5'/>
        <ThemeButton onpress={() => hacernu('6')} variants='tertiary' label='6'/>
        <ThemeButton onpress={() => console.log('-')} variants='secondary' label='-'/>
      </View>

       <View style={globalStyles.Row}>
        <ThemeButton onpress={() => hacernu('1')} variants='tertiary' label='1'/>
        <ThemeButton onpress={() => hacernu('2')} variants='tertiary' label='2'/>
        <ThemeButton onpress={() => hacernu('3')} variants='tertiary' label='3'/>
        <ThemeButton onpress={() => console.log('+')} variants='secondary' label='+'/>
      </View>

      <View style={globalStyles.Row}>
        <ThemeButton onpress={() => hacernu('0')} doblesize={true} variants='tertiary' label='0'/>
        <ThemeButton onpress={() => hacernu('.')} variants='secondary' label='.'/>
        <ThemeButton onpress={() => console.log('=')} variants='igual' label='='/>
       </View>

    </View>
  )
}

export default index