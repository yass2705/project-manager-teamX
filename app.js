console.log("projectmanager démarre...");
function creerprojet(nom,description){
    return{
        id:Date.now(),
        nom:nom,
        description:description,
        taches:[]
    };
}
//exemple d'utilisation
const projectDemo = creerprojet("projet démo","projet de test pour projectmanager");
console.log("project creée:",projectDemo);