function validarChamado (titulo: string): boolean {
    if (!titulo) return false;
    
    const cleanedTitle = titulo.trim();
    
    if (cleanedTitle.length === 0) return false;
    
    if (cleanedTitle.length < 5 || cleanedTitle.length > 100){
        return false;
    }
return true;
}
    export default validarChamado;