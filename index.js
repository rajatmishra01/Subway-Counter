let count = 0

function increment(){
    count += 1
    console.log(count)
    document.getElementById("cou").innerText = count

}

function save(){
    let c = count
    c+="-"
    console.log("previous count = " + c)
    document.getElementById("he").innerText += c
    document.getElementById("cou").innerText = 0
    count = 0
}