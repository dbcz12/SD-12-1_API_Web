export async function addUser(firstName, lastName, email) {
    try {
        const serverURL = 'http://localhost:3000/users';
        
        // Primero obtener la lista actual de usuarios (IDs)
        const getResponse = await fetch(serverURL);
        
        if (!getResponse.ok) {
            throw new Error(`Error al obtener usuarios: ${getResponse.status}`);
        }
        
        const existingUsers = await getResponse.json();
        
        // Determinar el próximo ID secuencial
        let nextId = 1;
        if (existingUsers.length > 0) {
            const maxId = Math.max(...existingUsers.map(user => user.id));
            nextId = maxId + 1;
        }
        
        // Crear el nuevo usuario
        const newUser = {
            id: nextId,
            firstName: firstName,
            lastName: lastName,
            email: email
        };
        
        // Enviar petición POST para agregar el nuevo usuario
        const postResponse = await fetch(serverURL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser)
        });
        
        if (!postResponse.ok) {
            throw new Error(`Error al agregar usuario: ${postResponse.status}`);
        }

        const addedUser = await postResponse.json();
        console.log('Usuario agregado exitosamente');
        return addedUser;
        }
         
        catch (error) {
        console.error('Error al agregar usuario:', error.message);
        throw error;
    }
}