import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Dashboard = () => {
    const { state } = useAuth();
    return (
        <section className="py-16 px-4 lg:px-0">
            <div className="container mx-auto rounded-3xl">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                    Dashboard
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis volutpat urna nec diam gravida luctus. Curabitur a eleifend nunc. Donec tristique iaculis porta. Suspendisse ac metus mi. Suspendisse varius, dolor quis finibus fringilla, justo dui fermentum mi, quis facilisis nisl tortor posuere libero. Sed vehicula dui id ante tempus, sit amet vestibulum purus tempor. Vestibulum quis mauris arcu. Sed sodales et nunc id finibus. Nullam suscipit pulvinar semper. Etiam justo odio, sagittis non fermentum id, pharetra malesuada lectus. Quisque tincidunt dolor a sapien luctus lacinia.
                </p>
                <p className="text-lg text-gray-600 mb-6">
                    Vivamus pharetra sapien eu dui semper, sit amet mattis nunc ultricies. Aliquam dictum leo nibh, et consectetur enim tincidunt ac. Donec eleifend tortor quis felis aliquet suscipit. Morbi et mauris a justo auctor fermentum. Nulla lacinia tempus vestibulum. Maecenas tincidunt quam in urna tincidunt ultricies. Cras enim metus, iaculis in lobortis vitae, vehicula non magna.
                </p>

                {state.isAuthenticated && (
                    <Link to='/tasks' className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800">
                        View Tasks
                    </Link>
                )}
            </div>
        </section>
    )
}

export default Dashboard