const display = document.querySelector(".display");
// const btn = document.querySelector(".btn");
// btn.addEventListener("click",async()=>{
//     try{
//         btn.disabled = true;
//         let response = await fetch("http://localhost:8080/Khushleen",{method:"GET"});
//         if(!response.ok){
//             throw new Error("Sad Sad");
//         }
//
//         let data = await response.json();
//         // let response = await fetch("hello");
//         // display.textContent = await response.text();
//         // console.log(data);
//         add(display,data);
//     }catch(e){
//         display.textContent = e.message();
//     }
//     finally {
//         btn.disabled = false;
//     }
// })
function add(display,data){
    const div1 = document.createElement("div");
    div1.textContent = `Name: ${data.name}`;
    const div2 = document.createElement("div");
    div2.textContent = `Age: ${data.age}`;
    display.replaceChildren(div1,div2);
}
const formBtn =  document.querySelector(".formBtn");
document.querySelector(".form").addEventListener("submit",async (e)=>{
    e.preventDefault();
    formBtn.disabled = true;
    try{
        const id = document.querySelector("#searchById");
        if(id.value === ""){
            display.textContent = "Enter an id to proceed";
            return;
        }
        // console.log (`/students/${id.value}`);
        const response = await fetch(`/students/${id.value}`);
        const data = await response.json();
        // console.log(data.name);
        if(data.name === null){
            display.textContent = "Enter a valid ID";
        }
        else{
            add(display,data);
        }

    }catch(err){
        display.textContent = err.message;
    }
    finally {
        formBtn.disabled = false;
    }
    document.querySelector(".form").reset();
})