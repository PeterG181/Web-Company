export default function Contact() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <form className="max-w-lg space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border p-2 rounded" />
        <input type="email" placeholder="Your Email" className="w-full border p-2 rounded" />
        <textarea placeholder="Your Message" className="w-full border p-2 rounded"></textarea>
        <button className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800">Send</button>
      </form>
    </div>
  );
}
