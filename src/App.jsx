import { useState } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
    const [amount, setAmount] = useState("");
    const [from, setFrom] = useState("usd");
    const [to, setTo] = useState("inr");
    const [convertedAmount, setConvertedAmount] = useState("");

    const currencyInfo = useCurrencyInfo(from);
    const options = Object.keys(currencyInfo);

    const swap = () => {
        setFrom(to);
        setTo(from);

        setConvertedAmount(amount);
        setAmount(convertedAmount);
    };

    const convert = () => {
        if (!amount || Number(amount) <= 0) {
            setConvertedAmount("");
            return;
        }

        if (!currencyInfo[to]) {
            return;
        }

        const result = Number(amount) * currencyInfo[to];

        setConvertedAmount(result.toFixed(2));
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-4 py-10">

            {/* ================= Background ================= */}

            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                {/* Blue blob */}
                <div
                    className="absolute -top-32 -left-32
                    w-96 h-96 rounded-full
                    bg-blue-500/30 blur-3xl
                    animate-pulse"
                />

                {/* Purple blob */}
                <div
                    className="absolute -bottom-40 -right-32
                    w-[450px] h-[450px] rounded-full
                    bg-purple-500/30 blur-3xl
                    animate-pulse"
                />

                {/* Cyan blob */}
                <div
                    className="absolute top-1/3 right-1/4
                    w-72 h-72 rounded-full
                    bg-cyan-400/10 blur-3xl
                    animate-pulse"
                />

                {/* Floating currency symbols */}
                <span
                    className="absolute top-20 left-[15%]
                    text-6xl text-white/5 font-bold
                    animate-bounce"
                >
                    $
                </span>

                <span
                    className="absolute bottom-20 left-[10%]
                    text-7xl text-white/5 font-bold
                    animate-pulse"
                >
                    ₹
                </span>

                <span
                    className="absolute top-32 right-[12%]
                    text-6xl text-white/5 font-bold
                    animate-bounce"
                >
                    €
                </span>

                <span
                    className="absolute bottom-24 right-[15%]
                    text-7xl text-white/5 font-bold
                    animate-pulse"
                >
                    £
                </span>
            </div>

            {/* ================= Main Container ================= */}

            <div className="relative z-10 w-full max-w-md">

                {/* Heading */}

                <div className="text-center mb-7 animate-[fadeIn_0.8s_ease-out]">

                    <div
                        className="inline-flex items-center justify-center
                        w-16 h-16 mb-4 rounded-2xl
                        bg-white/10 backdrop-blur-md
                        border border-white/20
                        shadow-2xl
                        hover:scale-110
                        hover:rotate-6
                        transition-all duration-500"
                    >
                        <span className="text-3xl">
                            💱
                        </span>
                    </div>

                    <h1
                        className="text-4xl sm:text-5xl
                        font-black text-white tracking-tight"
                    >
                        Currency
                        <span className="block text-transparent bg-clip-text
                        bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
                            Converter
                        </span>
                    </h1>

                    <p className="text-blue-200/80 mt-3 text-sm">
                        Convert currencies quickly, easily & accurately
                    </p>

                </div>

                {/* ================= Card ================= */}

                <div
                    className="group relative
                    bg-white/10 backdrop-blur-2xl
                    rounded-[2rem]
                    p-6
                    border border-white/20
                    shadow-[0_25px_80px_rgba(0,0,0,0.35)]
                    animate-[slideUp_0.8s_ease-out]"
                >

                    {/* Card glow */}

                    <div
                        className="absolute inset-0 rounded-[2rem]
                        bg-gradient-to-br from-white/10 to-transparent
                        pointer-events-none"
                    />

                    <form
                        className="relative"
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                        }}
                    >

                        {/* ================= From ================= */}

                        <div
                            className="transform transition-all duration-500
                            hover:-translate-y-1"
                        >
                            <InputBox
                                label="From"
                                amount={amount}
                                currencyOptions={options}
                                onAmountChange={(amount) =>
                                    setAmount(amount)
                                }
                                onCurrencyChange={(currency) => {
                                    setFrom(currency);
                                    setConvertedAmount("");
                                }}
                                selectCurrency={from}
                            />
                        </div>

                        {/* ================= Swap ================= */}

                        <div className="relative h-12 flex items-center justify-center">

                            <div
                                className="absolute w-full h-px
                                bg-gradient-to-r
                                from-transparent
                                via-white/20
                                to-transparent"
                            />

                            <button
                                type="button"
                                onClick={swap}
                                title="Swap currencies"
                                className="relative z-10
                                w-12 h-12
                                flex items-center justify-center
                                rounded-full
                                bg-gradient-to-br
                                from-blue-500 to-indigo-600
                                text-white
                                border-4 border-slate-900/40
                                shadow-xl
                                hover:shadow-blue-500/40
                                hover:scale-110
                                hover:rotate-180
                                active:scale-90
                                transition-all duration-500"
                            >
                                <span className="text-xl">
                                    ⇅
                                </span>
                            </button>

                        </div>

                        {/* ================= To ================= */}

                        <div
                            className="transform transition-all duration-500
                            hover:-translate-y-1"
                        >
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                currencyOptions={options}
                                onCurrencyChange={(currency) => {
                                    setTo(currency);
                                    setConvertedAmount("");
                                }}
                                selectCurrency={to}
                                amountDisable={true}
                            />
                        </div>

                        {/* ================= Convert Button ================= */}

                        <button
                            type="submit"
                            className="group/button relative
                            w-full mt-6
                            overflow-hidden
                            py-4 rounded-2xl
                            bg-gradient-to-r
                            from-blue-500
                            via-indigo-500
                            to-purple-600
                            text-white
                            font-bold text-lg
                            shadow-xl shadow-blue-900/30
                            hover:shadow-2xl
                            hover:shadow-blue-500/30
                            hover:-translate-y-1
                            active:translate-y-0
                            transition-all duration-300"
                        >

                            {/* Button shine */}
                            <span
                                className="absolute inset-0
                                -translate-x-full
                                group-hover/button:translate-x-full
                                transition-transform duration-700
                                bg-gradient-to-r
                                from-transparent
                                via-white/20
                                to-transparent"
                            />

                            <span className="relative flex items-center justify-center gap-2">
                                <span>
                                    Convert
                                </span>

                                <span className="text-blue-100">
                                    {from.toUpperCase()}
                                </span>

                                <span className="text-xl">
                                    →
                                </span>

                                <span className="text-purple-100">
                                    {to.toUpperCase()}
                                </span>
                            </span>

                        </button>

                    </form>

                    {/* ================= Footer ================= */}

                    <div className="relative flex items-center justify-center gap-3 mt-6">

                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

                        <p className="text-xs text-white/50">
                            Fast • Simple • Secure
                        </p>

                    </div>

                </div>

                {/* Bottom text */}

                <p className="text-center text-white/30 text-xs mt-5">
                    Real-time exchange rates
                </p>

            </div>
        </div>
    );
}

export default App;