const btn = document.querySelector(".btn");
const display = document.querySelector(".display");

btn.addEventListener("click",async ()=>{
    try{
        btn.disabled = true;
        let khush = 10;
        let response = await fetch("http://localhost:8080/khush");
        if(!response.ok){
            throw new Error();
        }
        console.log(response.status);

        // let data  = await response.json();
        // console.log(response.status);
        // console.log(data);
        display.textContent = await response.text();
    }
    catch (e){
        display.textContent = e.message;
    }
    finally {
        btn.disabled = false;
    }
})