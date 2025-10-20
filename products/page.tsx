import Link from "next/link";

const products = [
  { slug: "web-development", name: "Web Development", desc: "Modern and responsive websites." },
  { slug: "mobile-apps", name: "Mobile App Development", desc: "Android and iOS apps." },
  { slug: "it-consulting", name: "IT Consulting", desc: "Strategic solutions for your business." },
];

export default function Products() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link href={`/products/${p.slug}`} key={p.slug}>
            <div className="p-5 border rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
              <p className="text-gray-600">{p.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
