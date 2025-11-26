import { useState } from "react";
import { useDispatch } from "react-redux";
import { clearUserData, setUser } from "../redux/features/UserSlice";

const useAuthentication = () => {

    const dispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const signInCall = async ({email, password}) => {

        setIsLoading (true);
        try {
            // Simple login - accept any email and password
            // Check if admin credentials
            const isAdmin = email === "admin@gmail.com" && password === "admin@123";
            
            const userData = {
                uid: Date.now().toString(), // Generate simple UID
                email: email,
                role: isAdmin ? "admin" : "user"
            };

            dispatch(setUser(userData));

            setMessage({
                content: "You are successfully logged in!",
                isError: false
            });
        }
        catch (err) {
            console.log(err);

            setMessage({
                content: "Incorrect mail or password, please try again!",
                isError: true
            });

        } finally {
            setIsLoading (false);
        }
    };

    const signUpCall = async ({email, password}) => {

        setIsLoading (true);

        try {
            // Simple signup - accept any email and password
            const userData = {
                uid: Date.now().toString(), // Generate simple UID
                email: email,
                role: "user"
            };

            dispatch(setUser(userData));

            setMessage({
                content: "You are successfully signed up!",
                isError: false
            });

        } catch (err) {

            console.log(err);
            setMessage({
                content: err.message,
                isError: true
            });
        }
        finally {
            setIsLoading(false);
        }
    };

    const signOutCall = async () => {

        setIsLoading (true);

        try {
            dispatch(clearUserData());

            setMessage({
                content: "You are successfully logged out!",
                isError: false
            });
        }
        catch (err) {
            console.log(err);

            setMessage({
                content: err,
                isError: true
            });
        }
        finally {
            setIsLoading (false);
        }
    };

    return {isLoading, message, signInCall, signUpCall, signOutCall};
}

export default useAuthentication;