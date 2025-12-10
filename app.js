console.log("projectmanager démarre...");
function creerprojet(nom,description){
    return{
        id:Date.now(),
        nom:nom,
        description:description,
        taches:[]
    };
}
const projects =[
    {id:1,nom:"projet1"},
    {id:2 ,nom:"projet 2"}
];
const nouvelleliste = supprimerprojet(projects,1);
console.log("liste aprés suppression :",nouvelleliste);
//exemple d'utilisation
const projectDemo = creerprojet("projet démo","projet de test pour projectmanager");
console.log("project creée:",projectDemo);