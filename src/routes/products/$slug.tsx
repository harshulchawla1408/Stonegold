import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { ProductDetail } from "@/components/product/ProductDetail";
import { siteConfig } from "@/config/site";
import { getCategory, getProduct, relatedProducts } from "@/data/products";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product, category: getCategory(product.category), related: relatedProducts(product) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product not found" }, { name: "robots", content: "noindex" }] };
    const { product, category } = loaderData;
    const path = `/products/${product.slug}`;
    return pageHead(product.title, product.description, {
      path,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          description: product.description,
          brand: { "@type": "Brand", name: siteConfig.name },
          ...(category ? { category: category.name } : {}),
        },
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          ...(category ? [{ name: category.name, path: `/categories/${category.id}` }] : []),
          { name: product.title, path },
        ]),
      ],
    });
  },
  component: ProductPage,
  notFoundComponent: () => (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-bold">Product not found</h1>
      <Link to="/products" className="mt-4 inline-block text-primary">See all products</Link>
    </Container>
  ),
  errorComponent: () => <Container className="py-24 text-center">Something went wrong loading this product.</Container>,
});

function ProductPage() {
  const { product, category, related } = Route.useLoaderData();
  return <ProductDetail product={product} category={category} related={related} />;
}
