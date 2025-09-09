export async function delUser(id) {
    try {
        // Convertir el id a número si viene como string
        const userId = parseInt(id);
        if (isNaN(userId)) {
            throw new Error('El ID debe ser un número válido');
        }
        
        const serverURL = `http://localhost:3000/users/${userId}`;
        // Verificar si el usuario existe
        const getResponse = await fetch(serverURL);
        if (!getResponse.ok) {
            if (getResponse.status === 404) {
                console.log(`Usuario con ID ${userId} no encontrado`);
                return null;
            }
            throw new Error(`Error al verificar usuario: ${getResponse.status}`);
        }
        
        const userToDelete = await getResponse.json();
        // Enviar petición DELETE para eliminar el usuario
        const deleteResponse = await fetch(serverURL, {
            method: 'DELETE'
        });
        
        if (!deleteResponse.ok) {
            throw new Error(`Error al eliminar usuario: ${deleteResponse.status}`);
        }

        console.log(`Usuario con ID ${userId} eliminado exitosamente`);
        return { 
            message: `Usuario con ID ${userId} eliminado exitosamente`,
            deletedUser: userToDelete 
        };
        
    } catch (error) {
        console.error('Error al eliminar usuario:', error.message);
        throw error;
    }
}