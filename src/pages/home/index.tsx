import React, { useState } from "react";
import { Text, View, Image, TextInput, TouchableOpacity, Alert } from 'react-native';
import { style } from "./styles";
import api from "../../api/api"


export default function Gatos(){
    
    return(
        <View style={style.container}>
            <View>

                <Image source={require("../../assets/GATO.jpg")}
                style={style.imagem}/>

                <Image source={{uri: 'https://cdn2.thecatapi.com/images/78r.jpg'}}/>

                <Image/>

            </View>

            <View style={style.areaButton}>
                <TouchableOpacity style={style.button}>
                    <Text style={style.textButton}>Ver gatinho</Text>

                </TouchableOpacity>
            </View>

        </View>

    )
}