import { Colors } from "@/constants/Colors";
import { StyleSheet } from "react-native";

export  const globalStyles = StyleSheet.create({
    Background:{
       flex:1,
       backgroundColor: Colors.BackgroundColor
    },

    Calculadorcontainer: {
        flex: 1,
        justifyContent: 'flex-end',
        paddingBottom:20,
        marginHorizontal:20.
        
    },

    principal:{
        color: Colors.textprimary,
        fontSize: 50,
        textAlign:'right',
        fontWeight:'500',
    },
    RestPrincipal:{
        color: Colors.textsub,
        fontSize: 50,
        textAlign:'right',
        fontWeight:'500',
        marginBottom: 40,
    },
    Row:{
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom:18,
        paddingHorizontal:10
    },
    PressBtn:{
        backgroundColor: Colors.darkgray,
        width: 70,
        height: 70,
        textAlign: 'center',
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
    },
    BtnText:{
        color: Colors.textprimary,
        fontSize: 30,
        fontWeight: '400',
    },
    BtnPrimary:{
        color: Colors.botn2,
    },
    BtnSecondary:{
        color: Colors.botn3,
    },
    BtnTerciary:{
        color: Colors.botn1,
    },
    BtnIgual:{
        color: Colors.textprimary,
    },
    BtnIgualb:{
        backgroundColor: Colors.botn4,
    }
});