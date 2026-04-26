import "./App.css";

const fruits = [
{
name:"Apple",
price:120,
img:"https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg"
},
{
name:"Banana",
price:40,
img:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg"
},
{
name:"Avocado",
price:180,
img:"https://upload.wikimedia.org/wikipedia/commons/c/c2/Avocado.jpg"
},
{
name:"Blackberry",
price:300,
img:"https://upload.wikimedia.org/wikipedia/commons/2/29/Blackberries.jpg"
},
{
name:"Blueberry",
price:350,
img:"https://upload.wikimedia.org/wikipedia/commons/4/44/Blueberries.jpg"
},
{
name:"Cherry",
price:200,
img:"https://upload.wikimedia.org/wikipedia/commons/b/bb/Cherry_Stella444.jpg"
}
];

function App(){

return(

<div className="container">

{fruits.map((fruit,index)=>(

<div className="card" key={index}>

<img src={fruit.img} alt={fruit.name}/>

<h3>{fruit.name}</h3>

<p>Rs. {fruit.price}/kg</p>

<button>Add to Cart</button>

</div>

))}

</div>

);

}

export default App;