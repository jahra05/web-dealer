
import confirm from "../assets/check-mark.png";

export default function ConfirmProductRelatedAlert({
    productName,
    jumlahPengajuan,
    onDeactivate,
    onDelete,
    onCancel,
}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-4">
            <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">

                <div className="flex flex-col items-center text-center gap-4">

                    <div className="flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-[0_0_35px_rgba(96,165,250,0.35)]">
                        <img
                            src={confirm}
                            className="w-12 h-12 object-contain"
                            alt=""
                        />
                    </div>

                    <div className="w-full">
                        <h3 className="text-lg font-bold text-gray-900">
                            Produk Memiliki Data Terkait
                        </h3>

                        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                            Produk ini memiliki{" "}
                            <strong className="text-gray-900">
                                {jumlahPengajuan} riwayat pengajuan kredit pelanggan
                            </strong>.
                        </p>

                        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                            Jika produk dihapus permanen, seluruh riwayat
                            pengajuan dan data terkait akan ikut terhapus.
                            Data yang sudah dihapus tidak dapat dikembalikan.
                        </p>

                        <p className="mt-3 text-sm font-medium text-gray-700 leading-relaxed">
                            Sebaiknya nonaktifkan produk untuk menjaga
                            riwayat transaksi pelanggan.
                        </p>

                        <p className="mt-2 text-sm font-semibold text-gray-900">
                            Produk: {productName}
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 w-full mt-2">
                        <button
                            type="button"
                            onClick={onDeactivate}
                            className="w-full rounded-xl bg-[#004A7C] hover:bg-[#00395F] text-white p-3 text-sm font-semibold transition"
                        >
                            Nonaktifkan Produk
                        </button>

                        <button
                            type="button"
                            onClick={onDelete}
                            className="w-full rounded-xl bg-red-600 hover:bg-red-700 text-white p-3 text-sm font-semibold transition"
                        >
                            Hapus Permanen
                        </button>

                        <button
                            type="button"
                            onClick={onCancel}
                            className="w-full rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 p-3 text-sm font-medium transition"
                        >
                            Batal
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
