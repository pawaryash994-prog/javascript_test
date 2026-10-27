function checkInventory(quantity){

    if(quantity < 5){
        throw new Error("inventory quantity is below 5")
    }
    return "inventory is sufficient"
}

try{
    console.log(checkInventory(2));
    
}catch(error){
    console.log(error.message);
    
}