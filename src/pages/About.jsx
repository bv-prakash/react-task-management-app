import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext";

const About = () => {
    const aboutImag = "https://picsum.photos/500/500?random=1";
    const { state } = useAuth();
    return (
        <section className="py-16 px-4 lg:px-0">
            <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center rounded-3xl">
                <div className="lg:w-1/2 p-8 text-center lg:text-left">
                    <h2 className="text-lg font-semibold text-gray-700 mb-2">
                        Lorem Ipsum
                    </h2>
                    <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                        Lorem ipsum dolor sit amet, consectetur
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis volutpat urna nec diam gravida luctus. Curabitur a eleifend nunc. Donec tristique iaculis porta. Suspendisse ac metus mi. Suspendisse varius, dolor quis finibus fringilla, justo dui fermentum mi, quis facilisis nisl tortor posuere libero. Sed vehicula dui id ante tempus, sit amet vestibulum purus tempor. Vestibulum quis mauris arcu. Sed sodales et nunc id finibus. Nullam suscipit pulvinar semper. Etiam justo odio, sagittis non fermentum id, pharetra malesuada lectus. Quisque tincidunt dolor a sapien luctus lacinia.
                    </p>
                    <p className="text-lg text-gray-600 mb-6">
                        Vivamus pharetra sapien eu dui semper, sit amet mattis nunc ultricies. Aliquam dictum leo nibh, et consectetur enim tincidunt ac. Donec eleifend tortor quis felis aliquet suscipit. Morbi et mauris a justo auctor fermentum. Nulla lacinia tempus vestibulum. Maecenas tincidunt quam in urna tincidunt ultricies. Cras enim metus, iaculis in lobortis vitae, vehicula non magna.
                    </p>

                    {state.isAuthenticated ? (
                        <Link to='/tasks' className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800">
                            View Tasks
                        </Link>
                    ) : (
                        <Link to='/login' className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800">
                            Login
                        </Link>

                    )}
                </div>

                <div className="lg:w-1/2">
                    <img src={aboutImag} alt="About us image" className="w-full h-full object-cover lg:rounded-tr-3xl lg:rounded-br-3xl" width={500} height={500} />
                </div>
            </div>
        </section>
    )
}

export default About