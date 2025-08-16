import React, { use } from 'react';
import { AuthContext } from '../../Contexts/AuthContext';

const Profile = () => {
    const {user} = use(AuthContext);
    return (
        <div>
            <p>{user.email}</p>
        </div>
    );
};

export default Profile;