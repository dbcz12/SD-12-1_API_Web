export async function listUsers() {
    try {
        // URL del servidor
        const serverURL = 'http://localhost:3000/users';
        
        // obtener la lista de usuarios
        const response = await fetch(serverURL);
        
        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        // Obtener los datos JSON
        const users = await response.json();
        
        // Imprimir la respuesta 
        console.log(JSON.stringify(users, null, 2));
        
        return users;
        
    } catch (error) {
        console.error('Error al obtener la lista de usuarios:', error.message);
        throw error;
    }
}