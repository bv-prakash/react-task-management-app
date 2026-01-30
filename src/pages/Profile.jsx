import { useAuth } from "../context/AuthContext";
import LogoutButton from "../components/LogoutButton";

const Profile = () => {
    const profileImag = "https://picsum.photos/200/200?random=1";
    const { state } = useAuth();
    

    return (
        <section className="py-16 px-4 lg:px-0">
            <div className="container mx-auto flex flex-col-reverse lg:flex-row rounded-3xl">
                <div className="lg:w-1/2 p-8 lg:text-left">
                    <div className="w-25 h-25 rounded-full border ring-4 ring-gray-500 overflow-hidden mb-6">
                        <img src={profileImag} alt="user profile image" className="w-full h-full object-center" width={100} height={100} />
                    </div>
                    <h2 className="text-lg font-semibold text-gray-700 mb-2">
                        Hey {state.user?.name}
                    </h2>
                    <p className="text-lg text-gray-600 mb-4">{state.email?.email}</p>
                    <p className="text-lg text-gray-600 mb-6">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis volutpat urna nec diam gravida luctus. Curabitur a eleifend nunc. Donec tristique iaculis porta. Suspendisse ac metus mi. Suspendisse varius, dolor quis finibus fringilla, justo dui fermentum mi, quis facilisis nisl tortor posuere libero. Sed vehicula dui id ante tempus, sit amet vestibulum purus tempor. Vestibulum quis mauris arcu. Sed sodales et nunc id finibus. Nullam suscipit pulvinar semper. Etiam justo odio, sagittis non fermentum id, pharetra malesuada lectus. Quisque tincidunt dolor a sapien luctus lacinia.
                    </p>
                    {state.isAuthenticated && (
                        <LogoutButton  style={`w-fit bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 uppercase cursor-pointer `} />
                    )}
                </div>
            </div>
        </section>
    )
}

export default Profile