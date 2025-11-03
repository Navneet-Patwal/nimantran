
export default function LocationMap() {
  return (
    <section className="py-16  bg-muted">
      <div className="max-w-7xl mx-auto text-center px-4">
        <h2 className="text-3xl font-bold mb-4 text-header">
          Find Us in the Heart of Urgam Valley
        </h2>
        <p className="text-header mb-8">
          Easily reachable and surrounded by the Himalayas — your peaceful cozy stay awaits at Nimantran Homestay.
        </p>

        <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-lg">
          <iframe 
            name="nimantran homestay urgam map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3436.516916154167!2d79.45938537527103!3d30.534696395177097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a781abbd144d8d%3A0x3e2d473b3a7af5fd!2sNimantran%20Home%20stay!5e0!3m2!1sen!2sin!4v1761575353303!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}