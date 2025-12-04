import { ref } from 'vue';

export function useExample() {
    const exampleData = ref(null);

    const fetchData = async () => {
        // Simulate an API call
        exampleData.value = await new Promise(resolve => {
            setTimeout(() => {
                resolve('Fetched data');
            }, 1000);
        });
    };

    return {
        exampleData,
        fetchData
    };
}