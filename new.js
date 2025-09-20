document.addEventListener("DOMContentLoaded", function() {
    // Function to extract product ID from URL query string
    function getProductIdFromUrl() {
        var searchParams = new URLSearchParams(window.location.search);
        return searchParams.get('id');
    }

    // Simulated product data (replace with actual data retrieval)
    var products = [
        {
            id: 1,
            name: "Color Block Slip Dress",
            category: "UNIQLO",
            price: "Rs 1296",
            description: "This dress is a pink bodycon dress is a stylish and form-fitting garment that contours closely to the body, emphasizing curves and creating a sleek silhouette. Typically crafted from stretchy materials like spandex or polyester blends, it hugs the wearer's figure snugly from the neckline down to the hemline.",
            mainImage: "images/s-11.png",
            smallImages: [
                "images/s-11.png",
                "images/s-12.png",
                "images/s-13.png",
            ]
        },
        {
            id: 2,
            name: "Printed A-Line dress",
            category: "FOREVER 21",
            price: "Rs 1599",
            description: " The blazer is tailored with a structured silhouette, featuring defined shoulders, a tailored fit through the torso, and sometimes a slightly elongated length. It's made from high-quality fabrics such as wool, cotton, polyester blends, or linen, depending on the seasonality and intended use.",
            mainImage: "images/s-21.png",
            smallImages: [
                "images/s-21.png",
                "images/s-22.png",
            ]
        },
        {
            id: 3,
            name: "Belted Classic Blazer",
            category: "H&M",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/s-31.png",
            smallImages: [
                "images/s-31.png",
                "images/s-32.png",
                "images/s-33.png",
                "images/s-34.png",
            ]
        },
        {
            id: 4,
            name: "Darted Co-ord Set",
            category: "MANGO",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/s-41.png",
            smallImages: [
                "images/s-41.png",
                "images/s-42.png",
                "images/s-43.png",
                "images/s-44.png",
            ]
        },
        {
            id: 5,
            name: "Pollo collar T-Shirts",
            category: "US POLO",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/P-11.png",
            smallImages: [
                "images/P-11.png",
                "images/P-12.png",
                "images/P-13.png",
                "images/P-14.png",
            ]
        },
        {
            id: 6,
            name: "V-neck Knit Crop Top",
            category: "DRESSBERRY",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/P-21.png",
            smallImages: [
                "images/P-21.png",
                "images/P-22.png",
                "images/P-23.png",

            ]
        },
        {
            id: 7,
            name: "Crop top",
            category: "ZARA",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/P-31.png",
            smallImages: [
                "images/P-32.png",
                "images/P-33.png",
                "images/P-31.png",

            ]
        },
        {
            id: 8,
            name: "Halter-neck knit T-shirt",
            category: "STYLE CAST",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/P-41.png",
            smallImages: [
                "images/P-41.png",
                "images/P-42.png",
                "images/P-43.png",
            ]
        },
        {
            id: 9,
            name: "Mini skirts",
            category: "FABLE STREET",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/P-51.png",
            smallImages: [
                "images/P-51.png",
                "images/P-52.png",
                "images/P-53.png",
            ]
        },
        {
            id: 10,
            name: "Classic Printed shirt",
            category: "H&M",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/P-61.png",
            smallImages: [
                "images/P-61.png",
                "images/P-62.png",
                "images/P-63.png",
                "images/P-64.png",
            ]
        },
        {
            id: 11,
            name: "Cotton Shirt Dress",
            category: "ATHENA",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/P-71.png",
            smallImages: [
                "images/P-71.png",
                "images/P-72.png",
                "images/P-73.png",
            ]
        },
        {
            id: 12,
            name: "Floral Printed Maxi Dress",
            category: "STYLE CAST",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/s-81.png",
            smallImages: [
                "images/P-81.png",
                "images/P-82.png",
            ]
        },
        {
            id: 13,
            name: "Midi Sheath Dress",
            category: "ZARA",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/s-51.png",
            smallImages: [
                "images/s-51.png",
                "images/s-52.png",
                "images/s-53.png",
            ]
        },
        {
            id: 14,
            name: "Halter Neck Fit and Flare Dress",
            category: "SASSAFRAS",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/s-61.png",
            smallImages: [
                "images/s-61.png",
                "images/s-62.png",
                "images/s-63.png"
            ]
        },
        {
            id: 15,
            name: "MANGO",
            category: "Bodycon Dress",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/s-71.png",
            smallImages: [
                "images/s-71.png",
                "images/s-72.png",
                "images/s-73.png",
            ]
        },
        {
            id: 16,
            name: "V-Neck flare Dress",
            category: "DRESSBERRY",
            price: "Rs 1599",
            description: "This casual summer dress features a flowy design with breathable fabric, perfect for sunny days and beach outings. Available in multiple colors and sizes.",
            mainImage: "images/s-81.png",
            smallImages: [
                "images/s-81.png",
                "images/s-82.png",
                "images/s-83.png",
            ]
        },

    ];

    // Get product ID from URL
    var productId = getProductIdFromUrl();
    console.log("Product ID from URL:", productId);

    // Find the product based on productId
    var product = products.find(p => p.id == productId);
    console.log("Product found:", product);

// Update DOM with product details

if (product) {
    document.getElementById("productName").textContent = product.name;
    document.getElementById("productCategory").textContent = product.category;
    document.getElementById("productPrice").textContent = product.price;
    document.getElementById("productDescription").textContent = product.description;
    document.getElementById("MainImg").src = product.mainImage;

    // Dynamically load small images
    var smallImgContainer = document.getElementById("smallImgContainer");
    product.smallImages.forEach(function(imgSrc, index) {
        var smallImg = document.createElement("img");
        smallImg.src = imgSrc;
        smallImg.alt = "Small Image " + (index + 1);
        
// or any other fixed pixel value you prefer

        smallImg.classList.add("small-img");

        // Add click event listener to change main image
        smallImg.addEventListener("click", function() {
            document.getElementById("MainImg").src = imgSrc;
        });

        var div = document.createElement("div");
        div.classList.add("small-img-col");
        div.appendChild(smallImg);

        // Append each small image container below MainImg
        smallImgContainer.appendChild(div);
    });
} else {
    // Handle case where product is not found
    console.log("Product not found.");
    document.getElementById("productName").textContent = "Product Not Found";
    document.getElementById("productDescription").textContent = "Oops! We couldn't find the product details.";
}


});
