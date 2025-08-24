let num1 = "543"
let num2 = 24;

try{
    document.getElementById("type_conversion").textContent = (num1 + num2);
    const my_str = "Hello brother";
    const new_str = my_str.replace("brother" , "sister")
    document.getelementById("replace").textContent = new_str;

    const new_str2 = my_str.search("er");
    document.getElementById("search").textContent = new_str2;

    let add = (a,b) => a+b;
    document.getElementById("arrow").textContent = add(453,53)
}



catch(err){
    document.getElementById("error").textContent = err
}