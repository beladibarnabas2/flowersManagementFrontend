<script setup>
import { createFlower, deleteFlower, getFlower } from '../api/flowers';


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
        },
        async submitCreateFlower(){
            await createFlower(this.newFlower);
            await this.loadFlower();
        },
        async removeFlower(id){
            await deleteFlower(id);
            await this.loadFlower();
        }
    },
    mounted(){
        this.loadFlower();
    }
}

</script>
<template>
    <div bg-white class="border-2 border-slate-200 w-900 flex justify-center items-center rounded-2xl">
    <form @submit.prevent="submitCreateFlower" class="">
        <label for="name">Name</label>
        <input v-model="newFlower.name" type="text" name="name">
        
        <label for="color">Color</label>
        <input v-model="newFlower.color" type="text" name="color">
        
        <label for="image">Image</label>
        <input v-model="newFlower.image" type="text" name="image">
        
        <label for="isAngiosperm">IsAngiosperm</label>
        <input v-model="newFlower.isAngiosperm "type="checkbox" name="isAngiosperm">

        <button type="submit">Hozzáadás</button>
    </form>
    </div>

    <table>
        <thead>
            <tr>
                <th>id</th>
                <th>name</th>
                <th>color</th>
                <th>image</th>
                <th>isAngiosperm</th>
                <th>műveletek</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="flower in flowers">
                <td>{{ flower.id }}</td>
                <td>{{ flower.name }}</td>
                <td>{{ flower.color }}</td>
                <td><img :src= "flower.image" :alt="flower.name"></td>
                <td>{{ flower.isAngiosperm ? "nyilvatermő" : "nem" }}</td>
                <td><button @click="removeFlower(flower.id)">Törlés</button></td>
            </tr>
        </tbody>
    </table>
</template>