import { PastillasModel } from "../models/PastillasModel.js";

export class PastillasViewModel
{
    constructor()
    {
        this.pastillasModel= new PastillasModel();
    }
    async cargarPastillas(url)
    {
        console.log("Cargando pastillas desde el servidor web...");
       return await this.pastillasModel.getPastillasDelServidorWeb(url);
    }
    async cargarUsuario(url)
    {
       return await this.pastillasModel.getUsuarioDelServidorWeb(url);
    }

    render(datos)
    {
         var resultado="";
        for (let i=0;i<datos.length;i++)
        {
            resultado+=`  <!--repetir-->
            <div class="d-flex">
                <div class="flex-shrink-0">
                    <img
                        class="pastilla"
                        src="./assets/img/pastilla.png"
                        alt="Pastilla"
                    />
                </div>
                
                <div class="flex-grow-1 ms-3">
                    <h5>${datos[i].nombre}</h5>
                    <p>
                        Duración: ${datos[i].duracion} minutos
                    </p>
                    
                </div>
               
            </div>
             <!--repetir-->`;
              document.getElementById("info").innerHTML=resultado;
     
        }
    }


}
    