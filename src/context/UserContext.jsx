import {createContext, useState} from 'react';

export const UserContext = createContext();

export const UserContextProvider = ({children}) => {
    const [user, setUser] = useState();

    const signUp = (newUser) => setUser(newUser);
    const logOut = () => setUser(null);

    return (
        <UserContext.Provider value={{ user, signUp, logOut }}>
            {children}
        </UserContext.Provider>
    );
};