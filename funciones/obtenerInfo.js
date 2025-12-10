function obtenerinfo(item) {
    try {
    const {id, nombre, precio}= item;

    if (id === undefined || nombre === undefined || precio ==undefined ){
        throw new error (`El item no se encutra en el arreglo `)
}
console.log(`Infotmacion del item `)
console.log(`Nombre : `, nombre)
console.log(`id : `, id)
console.log(`Precio: `, precio)
} 
catch (error) {
    console.error (error.message)


}
}
module.exports ={obtenerinfo}
