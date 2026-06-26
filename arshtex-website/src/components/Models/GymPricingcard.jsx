const PricingCard = () => {
    return (
        <div className="flex justify-center items-center py-20">

            <div className="relative group w-[320px] rounded-2xl p-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 hover:scale-105 transition-all duration-500">

                {/* Inner Card */}
                <div className="bg-black rounded-2xl p-4 h-full">

                    {/* Title */}
                    <h2 className="text-white text-4xl font-bold mb-2 text-center">
                        Business Website
                    </h2>

                    {/* Price */}
                    <p className="text-5xl font-extrabold text-green-500 mb-8">
                        ₹2,999
                    </p>

                    {/* Features */}
                    <ul className="text-white-50 space-y-4 text-sm">
                        <li>✔ Smooth Animations</li>
                        <li>✔ Modern UI/UX Design</li>
                        <li>✔ Basic SEO Setup</li>
                        <li>✔ 3–5 Responsive Pages</li>
                        <li>✔ Fast Performance ⚡</li>
                    </ul>

                    {/* Button */}


                </div>

            </div>

        </div>
    );
};

export default PricingCard;