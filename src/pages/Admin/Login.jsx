import React, { useEffect, useState } from 'react';
import { FaClock, FaHeadset, FaLock, FaMotorcycle, FaShieldAlt, FaUser } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import CustomAlert from '../../components/CustomAlert';
import { FaShield } from 'react-icons/fa6';
import { BiArrowBack } from 'react-icons/bi';
import FormField from '../../components/FormField';
import ConfirmAlert from '../../components/ConfirmAlert';
import { getFunctionUrl, getSupabaseHeaders } from '../../config/supabase';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [infoDealer, setInfoDealer] = useState([])
    const [alert, setAlert] = useState(null)

    const getInfoDealer = async () => {
        try {
            const response = await fetch(getFunctionUrl('footer'), {
                headers: {
                    ...getSupabaseHeaders()
                }
            });

            const data = await response.json();

            setInfoDealer(data.data[0])
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getInfoDealer()
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const response = await fetch(getFunctionUrl("auth/login"), {
                method: 'POST',
                headers: getSupabaseHeaders(),
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (data.success) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                navigate("/admin/dashboard")
            } else {
                setAlert({
                    type: "warning",
                    message: "Terjadi Kesalahan"
                })
            }
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <>

            <div className="relative z-20 w-full min-h-screen">
                <div className="min-h-screen flex flex-col px-6 sm:px-10 lg:px-16">
                    <div className="flex items-center justify-between pt-7 lg:pt-9">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full overflow-hidden bg-white border border-slate-200 flex items-center justify-center">
                                <img
                                    src={infoDealer.logo}
                                    alt={infoDealer.nama_dealer}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="leading-tight">
                                <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#12385A]">
                                    {infoDealer.nama_dealer}
                                </h2>

                                <p className="text-[10px] sm:text-xs text-slate-500 tracking-wide">
                                    {infoDealer.title || "Dealer Resmi Honda"}
                                </p>
                            </div>

                        </div>


                        {/* Website */}
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className=" flex items-center
                    gap-2
                    text-xs
                    sm:text-sm
                    text-slate-500
                    hover:text-[#005EB8]
                    transition-colors
                    duration-300
                "
                        >
                            <span>←</span>

                            <span className="hidden sm:inline">
                                Buka Website
                            </span>
                        </button>

                    </div>



                    <div className="flex-1 flex items-center justify-center">

                        <form
                            className="
                    w-full
                    max-w-[500px]
                    -mt-8
                    sm:-mt-12
                    lg:-mt-16
                "
                            onSubmit={handleSubmit}
                        >

                            <div className="mb-8">

                                <p className="
                        text-[11px]
                        sm:text-xs
                        font-semibold
                        tracking-[5px]
                        text-[#005EB8]
                        uppercase
                        mb-4
                    ">
                                    Admin Portal
                                </p>

                                <h1 className="
                        text-4xl
                        sm:text-5xl
                        font-bold
                        tracking-tight
                        text-[#102D46]
                    ">
                                    Admin{" "}
                                    <span className="text-[#005EB8]">
                                        Login
                                    </span>
                                </h1>

                                <p className="
                        mt-4
                        text-sm
                        sm:text-base
                        leading-7
                        text-slate-500
                    ">
                                    Selamat datang kembali, silakan masuk
                                    untuk mengelola sistem dealer.
                                </p>

                                <div className="
                        w-12
                        h-1
                        bg-[#005EB8]
                        rounded-full
                        mt-6
                    " />

                            </div>


                            {/* ================= EMAIL ================= */}
                            <div className="mb-6">

                                <label className="
                        block
                        mb-2
                        text-sm
                        font-semibold
                        text-[#17344F]
                    ">
                                    Email
                                </label>

                                <div className="relative">

                                    <FaUser className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-[#6F9BC3]
                            text-sm
                        " />



                                    <input
                                        type="email"
                                        placeholder="Masukkan email anda"
                                        autoComplete="email"
                                        title="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="
                                w-full
                                h-[40px]
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                pl-11
                                pr-4
                                text-sm
                                text-[#17344F]
                                placeholder:text-slate-400
                                shadow-[0_2px_10px_rgba(15,41,66,0.05)]
                                transition-all
                                duration-300
                                focus:outline-none
                                focus:border-[#4D8DC5]
                                focus:ring-4
                                focus:ring-[#005EB8]/10
                            "
                                    />

                                </div>

                            </div>


                            {/* ================= PASSWORD ================= */}
                            <div className="mb-3">

                                <label className="
                        block
                        mb-2
                        text-sm
                        font-semibold
                        text-[#17344F]
                    ">
                                    Password
                                </label>

                                <div className="relative">

                                    <FaLock className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-[#6F9BC3]
                            text-sm
                        " />

                                    <input
                                        type="password"
                                        placeholder="Masukkan password"
                                        autoComplete="current-password"
                                        title="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="
                                w-full
                                h-[40px]
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                pl-11
                                pr-4
                                text-sm
                                text-[#17344F]
                                placeholder:text-slate-400
                                shadow-[0_2px_10px_rgba(15,41,66,0.05)]
                                transition-all
                                duration-300
                                focus:outline-none
                                focus:border-[#4D8DC5]
                                focus:ring-4
                                focus:ring-[#005EB8]/10
                            "
                                    />

                                </div>

                            </div>


                            {/* ================= FORGOT PASSWORD ================= */}
                            <div className="flex justify-end mb-7">

                                <button
                                    type="button"
                                    onClick={() => navigate("/admin/forgatPassword")}
                                    className="
                            text-xs
                            sm:text-sm
                            text-[#005EB8]
                            hover:text-[#003F73]
                            hover:underline
                            underline-offset-4
                            transition-colors
                            duration-300
                        "
                                >
                                    Lupa password?
                                </button>

                            </div>


                            {/* ================= LOGIN ================= */}
                            <button
                                type="submit"
                                className="
                        group
                        w-full
                        h-[40px]
                        rounded-xl
                        bg-[#002446]
                        text-white
                        font-semibold
                        text-sm
                        shadow-[0_8px_25px_rgba(0,94,184,0.18)]
                        transition-all
                        duration-300
                        hover:bg-[#004B91]
                        hover:shadow-[0_10px_30px_rgba(0,94,184,0.25)]
                        active:scale-[0.99]
                        flex
                        items-center
                        justify-center
                        gap-3
                    "
                            >
                                <span>Masuk</span>

                                <span className="
                        text-lg
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                    ">
                                    →
                                </span>
                            </button>

                        </form>

                    </div>


                    <div className="
            pb-7
            lg:pb-9
            flex
            justify-center
        ">

                        <div className="
                text-center
                text-[10px]
                sm:text-xs
                text-slate-400
            ">
                            © 2026 {infoDealer.nama_dealer}. All rights reserved.
                        </div>

                    </div>

                </div>
            </div>

            {alert && (
                <CustomAlert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
            )}
        </>
    );
};

export default Login;