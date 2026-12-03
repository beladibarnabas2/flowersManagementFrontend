<script setup>
import { getFlower } from '../api/flowers';


</script>
<script>
export default {
    name: 'FlowersManagement',
    data() {
        return {
            flowers: [],
            newFlower: {
                id: -1,
                name: "",
                color: "",
                image: "",
                isAngiosperm: false
            },
        };
    },
    methods: {
        async loadFlower(){
            this.flowers = await getFlower();
        } 
    },
    mounted(){
        this.loadFlower();
    }

}

</script>
<template>
    <table>
        <thead>
            <tr>
                <th>id</th>
                <th>name</th>
                <th>color</th>
                <th>image</th>
                <th>isAngiosperm</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="flower in flowers">
                <td>{{ flower.id }}</td>
                <td>{{ flower.name }}</td>
                <td>{{ flower.color }}</td>
                <td><img :src= "flower.image" :alt="flower.name"></td>
                <td>{{ flower.isAngiosperm ? "nyilvatermő" : "nem" }}</td>
            </tr>
        </tbody>
    </table>





</template>