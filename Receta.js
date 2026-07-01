function cortarIngredientes(ingredientes, callback){
    setTimeout(() => {
        console.log("Cortando ando: ", ingredientes)
        callback();
    }, 2000)
}

function cocinar(ingredientes, callback){
    setTimeout(() => {
        console.log("Cocinando ando: ", ingredientes)
        callback();
    }, 3000)
}

function servirPlato(plato){
    console.log("LIMSTOOO! Ya te serví!")
}

function prepararReceta(plato, callback){
    console.log("Preparando ando la receta: ", plato)
    cortarIngredientes("vegetales", () => {
        cocinar("Saltear", () => {
            cortarIngredientes("Pollo", ()=>{
                cocinar("freir", () =>{
                    cocinar("Mezclar todito", ()=>{
                        servirPlato(plato);
                        callback();
                    })
                })
            })
        })
    })
}

prepararReceta("Pollo al wok", ()=>{
    console.log("Receta completada")
})