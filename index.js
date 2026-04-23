import { Kartyak } from "./Kartyak.js";
import Services from "./Services.js";

const SZULO_ELEM = document.querySelector(".galeria");
const VEG_PONT = "https://fakestoreapi.com/products";
const userV = "https://fakestoreapi.com/users";

const services = new Services()

//services.getData(VEG_PONT,termekAdatok);
services.getData(userV,userData);

function termekAdatok(data){
    console.log(data)
    new Kartyak(SZULO_ELEM,data).display();
}

function userData(data){
    new Kartyak(SZULO_ELEM,data).display(true);
}
