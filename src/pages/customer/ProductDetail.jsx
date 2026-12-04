import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import LeadModal from '../../components/LeadModal';
import { FaMessage, FaStar } from "react-icons/fa6";
import { FaArrowCircleLeft, FaCheckCircle } from 'react-icons/fa';
import { IoSend } from 'react-icons/io5';
import { MdOutlineKeyboardArrowLeft } from 'react-icons/md';
import { object, tr } from 'framer-motion/client';
import { getFunctionUrl, getSupabaseHeaders, } from "../../config/supabase";
import { CgChevronUp } from 'react-icons/cg';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [infoContact, setInfoContact] = useState([])
  const [kategoriSpesifikasi, setKategoriSpesifikasi] = useState([])

  const [fotoPartMotor, setFotoPartMotor] = useState([])
  const [pilihFoto, setPilihFoto] = useState("")

  // Simulation State
  const [dp, setDp] = useState(2000000);
  const [tenor, setTenor] = useState(36);
  const [monthlyInstallment, setMonthlyInstallment] = useState(0);
  const [spek, setSpek] = useState([])
  const [warna, setWarna] = useState([])
  const [openKategori, setOpenKategori] = useState(null)


  const getFotoProduk = async () => {
    try {
      const response = await fetch(getFunctionUrl(`foto_motor/${id}`), {
        headers: {
          ...getSupabaseHeaders(),
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFotoPartMotor(data.data || []);
      } else {
        setFotoPartMotor([]);
      }
    } catch (error) {
      console.error("ERROR FOTO:", error);
    }
  };


  const getKategoriSpesifikasi = async () => {
    try {
      const response = await fetch(getFunctionUrl("kategori-spesifikasi"), {
        headers: {
          ...getSupabaseHeaders(),
        },
      });
      const data = await response.json();

      if (data.success) {
        setKategoriSpesifikasi(data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getWhatapps = async () => {
    try {

      const response = await fetch(getFunctionUrl("footer"), {
        headers: {
          ...getSupabaseHeaders(),
        },
      });

      const data = await response.json();

      setInfoContact(data.data[0])

    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {

    const getMotorDetail = async () => {

      setLoading(true);

      try {

        const response = await fetch(getFunctionUrl(`motor/${id}`), {
          headers: {
            ...getSupabaseHeaders(),
          },
        });
        const data = await response.json();


        if (data.success) {
          setBike(data.data);

          setDp(Math.floor(data.data.harga * 0.15));
        }

      } catch (error) {
        console.log(error);

      } finally {
        setLoading(false);
      }

    };

    getMotorDetail();

  }, [id]);


  const getSpesifikasi = async () => {

    try {
      const response = await fetch(getFunctionUrl(`spesifikasi/${id}`), {
        headers: {
          ...getSupabaseHeaders(),
        },
      });
      const data = await response.json();

      if (data.success) {
        setSpek(data.data)
      }
    } catch (error) {
      console.log(error)
    }
  };

  const groupSpesifikasi = spek.reduce((acc, item) => {
    if (!acc[item.id_kategori_spesifikasi]) {
      acc[item.id_kategori_spesifikasi] = {
        id_kategori_spesifikasi: item.id_kategori_spesifikasi,
        nama_kategori: item.nama_kategori,
        items: []
      }
    }
    acc[item.id_kategori_spesifikasi].items.push(item);
    return acc
  }, {})

  const getWarna = async () => {
    try {
      const response = await fetch(getFunctionUrl('warna'), {
        headers: {
          ...getSupabaseHeaders(),
        },
      });

      const data = await response.json()

      if (data.success) {
        setWarna(data.data)
      }
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    if (!id) return;

    getFotoProduk()
    getSpesifikasi()
    getWarna()
    getWhatapps()
    getKategoriSpesifikasi()
  }, [id])

  useEffect(() => {
    if (bike) {
      const loanAmount = bike.harga - dp;
      const installment = loanAmount / tenor;
      setMonthlyInstallment(installment);
    }
  }, [bike, dp, tenor]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#002446] border-t-transparent rounded-full"
        />
        <p className="text-[#4B5563] font-bold animate-pulse uppercase tracking-widest text-xs">Memuat Produk...</p>
      </div>
    );
  }

  if (!bike) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6">
        <h2 className="text-2xl font-black text-gray-900">Produk Tidak Ditemukan</h2>
        <button
          onClick={() => navigate('/')}
          className="bg-[#00345F] text-white px-8 py-3 rounded-xl font-bold flex items-center space-x-2"
        >
          <FaArrowCircleLeft size={20} />
          <span>Kembali ke Beranda</span>
        </button>
      </div>
    );
  }


  const openWhatsApp = () => {
    const message = `halo admin, saya tertarik dengan Honda ${bike.nama_motor}. Saya ingin mengetahui informasi lebih lanjut mengenai unit tersebut`
    window.open(`https://wa.me/${infoContact.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };


  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.button initial={{ opacity: 0, x: -2 }}
          animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => navigate('/')}
          className="mb-8 flex items-center space-x-2 text-gray-400 hover:text-[#00345F] font-bold transition-colors group"
        >
          <MdOutlineKeyboardArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Kembali ke Daftar Motor</span>
        </motion.button>

        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Image and Specs */}
          <div>
            <div className="bg-gray-50 rounded-md  mb-8  relative overflow-hidden border border-gray-100">
              <AnimatePresence mode="wait">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={pilihFoto || bike.gambar}
                    initial={{ opacity: 0, scale: 0.8, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    src={
                      fotoPartMotor.find(
                        (foto) => String(foto.id_foto) === String(pilihFoto)
                      )?.gambar || bike.gambar
                    }
                    alt={
                      fotoPartMotor.find(
                        (foto) => String(foto.id_foto) === String(pilihFoto)
                      )?.keterangan || bike.nama_motor
                    }
                    className="w-full h-auto drop-shadow-2xl relative z-10 object-contain max-h-[400px] rounded-md"
                  />
                </AnimatePresence>
              </AnimatePresence>


            </div>

            {fotoPartMotor.length > 0 && (
              <div className='relative z-10 mb-4 flex max-w-full gap-3 overflow-x-auto pb-2 justify-center'>
                <button type='button' onClick={() => setPilihFoto("")}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white ${!pilihFoto ? "border-[#00345F]" : "border-gray-200"}`}>
                  <img
                    src={bike.gambar}
                    alt={bike.nama_motor}
                    className="h-full w-full object-contain"
                  />
                </button>

                {fotoPartMotor.map((foto) => (
                  <button
                    key={foto.id_foto}
                    type="button"
                    onClick={() => setPilihFoto(String(foto.id_foto))}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white ${String(pilihFoto) === String(foto.id_foto)
                      ? "border-[#00345F]"
                      : "border-gray-200"
                      }`}
                  >
                    <img
                      src={foto.gambar}
                      alt={foto.keterangan || "Foto motor"}
                      className="h-full w-full "
                    />
                  </button>
                ))}
              </div>
            )}
            <div>
              <motion.h4
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className='font-black text-gray-900 mb-6 uppercase tracking-wider text-sm'>
                Spesifikasi Utama
              </motion.h4>


              <div className='mt-6 space-y-3'>

                {Object.values(groupSpesifikasi || {}).length === 0 ? (
                  <div className='py-8 text-center'>
                    <p className='text-sm text-gray-500'>
                      Spesifikasi motor belum tersedia
                    </p>
                  </div>
                ) : (
                  Object.values(groupSpesifikasi).map((kategori) => (
                    <div className='overflow-hidden rounded-xl border-gray-100' key={kategori.id_kategori_spesifikasi}>
                      <button type='button'
                        onClick={() => setOpenKategori(openKategori === kategori.id_kategori_spesifikasi ? null : kategori.id_kategori_spesifikasi)}
                        className="flex w-full items-center justify-between gap-3 bg-gray-50 px-4 py-4 text-left transition-colors hover:bg-gray-100"
                      >
                        <span className="text-sm font-bold uppercase tracking-wide text-[#004A7C]">
                          {kategori.nama_kategori}
                        </span>

                        <motion.div animate={{
                          rotate:
                            openKategori === kategori.id_kategori_spesifikasi
                              ? 180
                              : 0
                        }}
                          transition={{ duration: 0.25 }}
                          className="shrink-0 text-gray-500"
                        >
                          <CgChevronUp size={18} />
                        </motion.div>
                      </button>

                      <AnimatePresence initial={false}>
                        {openKategori === kategori.id_kategori_spesifikasi && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="divide-y divide-gray-100 px-4">
                              {kategori.items.map((item) => (
                                <div
                                  key={item.id_speksifikasi}
                                  className="flex items-start justify-between gap-4 py-3"
                                >
                                  <span className="text-sm text-gray-500">
                                    {item.nama_spesifikasi}
                                  </span>

                                  <span className="text-sm font-medium text-gray-800 text-right">
                                    {item.nilai}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  ))
                )}
              </div>
            </div>


          </div>

          {/* Right Column: Info and Simulation Summary */}
          < motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} className="mt-12 lg:mt-0">
            <div className="mb-10">
              <span className="inline-block px-3 py-1 rounded bg-blue-50 text-[#004A7C] text-[10px] font-black mb-4 uppercase tracking-widest">UNIT TERSEDIA</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#00182F] mb-3">{bike.nama_motor} <span className="text-[#00182F">{bike.type}</span></h2>
              <h3 className="text-4xl font-black text-[#004A7C] mb-6">Rp {Number(bike.harga).toLocaleString("id-ID")}</h3>
              <p className="text-gray-600 leading-relaxed max-w-lg mb-8 text-lg">
                {bike.deskripsi}
              </p>

              <div className="mb-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap gap-4">
                  {warna.map((item) => (
                    <div
                      key={item.id_warna}
                      className="flex items-center gap-3"
                    >
                      <div
                        className="w-8 h-8 rounded-full border"
                        style={{
                          backgroundColor: item.kode_warna
                        }}
                      />

                    </div>
                  ))}

                </motion.div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex-1 min-w-[200px] bg-[#002446] hover:bg-[#00345F] text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-[#F2F8FC] flex items-center justify-center space-x-2 active:scale-95"
                >
                  <IoSend size={20} />
                  <span>Ajukan Kredit</span>
                </button>
                <button
                  onClick={openWhatsApp}
                  className="flex-1 min-w-[200px] bg-green-500 hover:bg-green-600 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-green-100 flex items-center justify-center space-x-2 active:scale-95"
                >
                  <FaMessage size={20} />
                  <span>WhatsApp Sales</span>
                </button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-gray-50 border border-gray-100 rounded-[40px] p-8 md:p-10 shadow-sm relative overflow-hidden">
              <div id="simulasi" className="relative z-10">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <h4 className="text-2xl font-black text-gray-900">Simulasi Kredit</h4>
                    <p className="text-sm text-gray-500 font-medium">Hitung cicilan bulanan secara instan</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">TENOR</p>
                    <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-900 border border-gray-200">{tenor} Bulan</span>
                  </div>
                </div>

                <div className="space-y-8 mb-10">
                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Uang Muka (DP)</label>
                      <span className="text-[#006A9E] font-black text-sm">Rp {dp.toLocaleString('id-ID')}</span>
                    </div>
                    <input
                      type="range"
                      min={500000}
                      max={bike.harga * 0.7}
                      step={100000}
                      value={dp}
                      onChange={(e) => setDp(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#002446]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-4 tracking-widest">Pilih Tenor (Bulan)</label>
                    <div className="grid grid-cols-4 gap-3">
                      {[11, 17, 23, 29, 35].map((t) => (
                        <button
                          key={t}
                          onClick={() => setTenor(t)}
                          className={`py-3 rounded-xl font-black transition-all text-xs ${tenor === t ? 'bg-[#00345F] text-white shadow-lg shadow-[#E6F1F7]' : 'bg-white text-gray-400 border border-gray-200 hover:border-[#006A9E]'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">ESTIMASI CICILAN</p>
                  <h4 className="text-4xl font-black text-[#006A9E] mb-6">Rp {Math.round(monthlyInstallment).toLocaleString('id-ID')}<span className="text-base text-gray-400 ml-2 font-bold">/ bln</span></h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2 text-green-600">
                      <FaCheckCircle size={14} />
                      <span className="text-[10px] font-black uppercase tracking-wider">Tanpa Biaya Admin</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <FaCheckCircle size={14} />
                      <span className="text-[10px] font-black uppercase tracking-wider">Asuransi Jiwa</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <FaCheckCircle size={14} />
                      <span className="text-[10px] font-black uppercase tracking-wider">Approval 24 Jam</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <FaCheckCircle size={14} />
                      <span className="text-[10px] font-black uppercase tracking-wider">Bunga 0% Promo</span>
                    </div>
                  </div>
                </div>

                <p className="text-[10px] text-gray-400 mt-6 italic">*Harga di atas adalah estimasi simulasi dan dapat berubah sewaktu-waktu sesuai kebijakan dealer.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div >

      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        bike={bike}
        tenor={tenor}
      />
    </section >
  );
};

export default ProductDetail;
