import React from "react";
import useUser from "../hooks/use-user";

export default function UserInfo() {
    const { user, userRequestStatus, getUser } = useUser()

    React.useEffect(() => {
        getUser("gio")
    }, [getUser])

    if (userRequestStatus === 'loading') {
        return <div>Carregando...</div>
    }

    return (
        <ul>
            <li>Nome: {user?.name}</li>
            <li>UserName: {user?.id}</li>
        </ul>
    )
}