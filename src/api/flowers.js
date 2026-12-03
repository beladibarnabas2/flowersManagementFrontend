const API_URL = "http://192.168.3.20:3000/api/flowers";

const getFlower = async () => {
    const response = await fetch(API_URL);
    return response.json();
}

const createFlower = async (flower) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(flower)
    });
    return response.json();
}

const deleteFlower = async (id) => {
    const response = await fetch(API_URL + "/" + id, {
        method: "DELETE"
    });
    return response.json();
}

const updateFlower = async ({ id, name, color, image, isAngiosperm }) => {
    const response = await fetch(API_URL + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(flower)
    });
    return response.json();
}

export { getFlower, createFlower, deleteFlower, updateFlower };