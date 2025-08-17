import ProductCard from "./components/ProductCard"

function App() {
   const productCard =[
      {
        id: 1,
        image:"soap.webp",
        Name: "silka",
        price:"2.99",
        discription: "whitening soap tambal sa bon-e",
      },
      {
        id: 2,
        image:"drivemax.jpg",
        Name: "drivemax",
        price:"3.99",
        discription: "pangpalagsik sa kalawasan",
      },
      {
        id: 3,
        image:"inoflox.webp",
        Name: "inoplox",
        price:"1.99",
        discription: "tambal sa sira",
      },
      {
        id: 4,
        image:"colgate.avif",
        Name: "colgate",
        price:"1.00",
        discription: "tambal sa bahog baba ug yellow",
      },
      {
        id: 5,
        image:"toothbrush.jpg",
        Name: "toothbrush",
        price:"1.00",
        discription: "gamit sa ngipon",
      },
      {
        id: 6,
        image:"headphone.jpg",
        Name: "headphone",
        price:"1.50",
        discription: "pa music music ragud",
      },
    ];
    return(
      <div className="Product-list">
        <ProductCard productCard ={productCard}/>
      </div>
      
    );

}
export default App
