import {createContext, useState} from 'react';

export const UserContext = createContext();

const users = [
    {
        name: 'Mario Rossi',
        email: 'mario.rossi@example.com',
        password: 'password123',
    },
    {
        name: 'Giulia Bianchi',
        email: 'giulia.bianchi@example.com',
        password: 'react456',
    },
];

export const UserContextProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const signUp = (newUser) => setUser(newUser);

    const login = ({ email, password }) => {
        const matchingUser = users.find(
            (savedUser) =>
                savedUser.email === email.trim().toLowerCase() &&
                savedUser.password === password
        );

        if (!matchingUser) return false;

        setUser({ name: matchingUser.name, email: matchingUser.email });
        return true;
    };

    const logout = () => setUser(null);

    return (
        <UserContext.Provider value={{ users, user, signUp, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};