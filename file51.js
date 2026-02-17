const url = "https://jsonplaceholder.typicode.com/users"

async function fetchdata(){
    const response = await fetch(url)
    const result = await response.json()
    console.log(result);
}
fetchdata()