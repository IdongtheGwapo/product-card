
function ProductCard({productCard}){
    const handleBuy = (Name)=> {
        console.log(`you click buy me for: ${Name}`);
    };
return(
    <div className="product-card">
        {productCard.map((products) =>(
            <div key={products.id} className="card">
           <img src={products.image} alt={products.Name}/>
           <h1>{products.Name}</h1>
           <p>${products.price}</p>
            <p>{products.discription}</p>
            <button onClick={()=> handleBuy(products.Name)}>Buy now</button>
            </div>
        ))} 
    </div>
);
}
export default ProductCard;