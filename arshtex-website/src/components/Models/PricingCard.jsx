const PricingCard = () => {
    return (
        <div className="flex justify-center items-center py-20">

            <div className="relative group w-[450px] rounded-2xl p-[2px] bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-800">

                {/* Inner Card */}
                <div className="bg-black rounded-3xl p-8 h-full">

                    {/* Title */}
                    <h2 className="text-white text-4xl font-bold mb-3">
                        Business 3D Website
                    </h2>

                    {/* Price */}
                    <p className="text-5xl font-extrabold text-purple-500 mb-8">
                        ₹9,999
                    </p>

                    {/* Features */}
                    <ul className="text-white-50 space-y-4 text-lg">
                        <li>✔ Smooth 3D Animations</li>
                        <li>✔ Modern UI/UX Design</li>
                        <li>✔ Basic SEO Setup</li>
                        <li>✔ 5–8 Responsive Pages</li>
                        <li>✔ Fast Performance ⚡</li>
                    </ul>

                    {/* Button */}


                </div>

            </div>

        </div>
    );
};

export default PricingCard;