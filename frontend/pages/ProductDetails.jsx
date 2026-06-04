import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProductDetails() {
    const { id } = useParams();
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`${BASEURL}/api/products/${id}/`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch product");
                }
                return response.json();
            })
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, [BASEURL, id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!product) {
        return <div>Product not found.</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <Link to="/" className="mb-4 inline-block text-blue-600 hover:underline">
                Back to products
            </Link>
            <div className="mx-auto max-w-3xl bg-white rounded-xl shadow-md p-6">
                {product.image && (
                    <img
                        src={`${BASEURL}${product.image}`}
                        alt={product.name}
                        className="w-full h-80 object-cover rounded-lg mb-6"
                    />
                )}
                <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
                <p className="text-xl font-semibold text-gray-700 mt-3">${product.price}</p>
                <p className="text-gray-600 mt-4">{product.description}</p>
            </div>
        </div>
    );
}

export default ProductDetails;
