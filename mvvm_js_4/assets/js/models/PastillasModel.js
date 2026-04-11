export class PastillasModel
{
   async getPastillasDelServidorWeb(url)
   {
       console.log("--url: "+url);
       const datos= await fetch(url);
       if (!datos.ok)
       {
         return null;
       }
       const resultado= await datos.json();
       console.log("Datos recibidos del servidor web: "+JSON.stringify(resultado));
       return resultado;

   }
   async getUsuarioDelServidorWeb(url)
   {
       const datos= await fetch(url);
       if (!datos.ok)
       {
         return null;
       }
       const resultado= await datos.json();
       return resultado;

   }

}
