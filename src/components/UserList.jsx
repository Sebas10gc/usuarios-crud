import {Link} from 'react-router-dom';
import UserItem from './UserItem';

const UserList = ({ Usuarios,onDelete,Loading }) => {
    if (Loading) return <div>Loading...</div>;

    return (
        <div className="user-page">
            <div className="user-header">
                <h2>Lista de Usuarios {Usuarios.length}</h2>
                <Link to="/users/create" className="btn btn-primary">Crear Usuario</Link>
            </div>
            <div className="user-list">
                {Usuarios.length === 0 ? (
                    <p>No hay usuarios disponibles.</p>
                ) : (
                    Usuarios.map((usuario) => (
                        <UserItem key={usuario.id} usuario={usuario} onDelete={onDelete} />
                    ))
                )}                        
            </div>
        </div>
    );
}

export default UserList;