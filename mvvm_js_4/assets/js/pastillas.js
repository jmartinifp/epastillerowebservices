import { Config } from "../config/config.js";
import { PastillasViewModel } from "./viewmodel/PastillasViewModel.js";

const config= new Config();
console.log("---"+config.getUrlPastillas());

const pastillasViewModel= new PastillasViewModel();
const datos=await pastillasViewModel.cargarPastillas(config.getUrlPastillas());
console.log("+++"+JSON.stringify(datos));
if (datos!=null)
{
    console.log(JSON.stringify(datos));
    pastillasViewModel.render(datos);
    

}
