import { getReservationsAdmin } from "@/lib/data/reservations";
import { ReservationsTable } from "@/components/admin/ReservationsTable";

export default async function AdminReservationsPage() {
  const reservations = await getReservationsAdmin();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ivory">การจองโต๊ะ</h1>
      <p className="mt-2 max-w-lg font-sans text-sm text-taupe">
        คำขอจองโต๊ะที่ส่งมาจากหน้าเว็บ กดยืนยันหรือยกเลิกเมื่อติดต่อลูกค้าแล้ว
      </p>
      <div className="mt-10">
        <ReservationsTable reservations={reservations} />
      </div>
    </div>
  );
}
