const display = document.querySelector(".display");
const btn = document.querySelector(".btn");
btn.addEventListener("click",async()=>{
    try{
        btn.disabled = true;
        let response = await fetch("http://localhost:8080/Khushleen",{method:"GET"});
        if(!response.ok){
            throw new Error("Sad Sad");
        }

        let data = await response.json();
        // console.log(data);
        add(display,data);
    }catch(e){
        display.textContent = e.message();
    }
    finally {
        btn.disabled = false;
    }
})
function add(display,data){
    const div1 = document.createElement("div");
    div1.textContent = `Name: ${data.name}`;
    const div2 = document.createElement("div");
    div2.textContent = `Age: ${data.age}`;
    display.append(div1,div2);
}