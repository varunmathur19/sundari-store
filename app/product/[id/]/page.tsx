import { Metadata } from "next";
import productsData from "@/public/data/products.json";
import ProductDetailClient from "./ProductDetailClient";
import SectionWrapper from "@/components/SectionWrapper";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = productsData.find((p) => p.id === id);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = productsData.find((p) => p.id === id);

  if (!product) {
    return (
      <SectionWrapper className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-lotus-text-primary mb-4">Product Not Found</h1>
        <Link href="/products" className="text-lotus-accent hover:text-lotus-pink underline">
          Return to Products
        </Link>
      </SectionWrapper>
    );
  }

  // Cast to avoid type mismatch with the client component if necessary
  return <ProductDetailClient product={product as any} />;
}
