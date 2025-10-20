const products = {
  "web-development": {
    name: "Web Development",
    details: "We create responsive, SEO-friendly websites using the latest technologies such as React, Next.js, and Laravel.",
  },
  "mobile-apps": {
    name: "Mobile App Development",
    details: "Our mobile team builds cross-platform applications using Flutter and React Native.",
  },
  "it-consulting": {
    name: "IT Consulting",
    details: "We help your company find the right digital strategy to improve performance and scalability.",
  },
};

export default function ProductDetail({ params }) {
  const { slug } = params;
  const product = products[slug];

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
      <p className="text-gray-700">{product.details}</p>
      <a href="/products" className="inline-block mt-6 text-blue-700 hover:underline">← Back to Services</a>
    </div>
  );
}
