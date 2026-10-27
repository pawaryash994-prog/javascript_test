function fetchProduct(){
    return new Promise((resolve , reject)=>{

        setTimeout(()=>{
            const product={

                name: " laptop",
                price:50000,
                avaliablity:"in stock"
            }

            resolve(product)
        },2000)
    })
}
fetchProduct()

.then(product =>{
    console.log("product name"+product.name);
    console.log("product price"+product.name);
    console.log("product availablity"+product.avaliablity);
    
})

.catch(error=>{

    console.log("error"+error.message);
    
})