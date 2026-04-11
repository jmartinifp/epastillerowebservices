export class Config{
    constructor()
    {
        this.urlPastillas="https://epastillerowebservices.vercel.app/pastillas.json";
		this.urlPastillas="https://epastillerowebservices.vercel.app/pastillas.json";
		
        this.urlUsuario="http://localhost/epastillerosjs/api2.php";
    }
    getUrlPastillas()
    {
        return this.urlPastillas;
    }
    getUrlUsuario()
    {
        return this.urlUsuario;
    }
}