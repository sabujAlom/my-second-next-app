import Image from "next/image";


const FoodDetailPage = async({params}) => {
    const {foodId} = await params;
    const res = await fetch (`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`);
    const data = await res.json();
    
    const food = data.data;
    
   const { id, dish_name, image_link , main_ingredients} = food;

    return (
        <div>
            <h2>Show deails of food: {foodId}</h2>
            <h3 className="text-3xl">{dish_name}</h3>
            <Image 
            src={image_link}
            alt={dish_name}
            width={300}
            height={200}
            >

            </Image>
             {
                main_ingredients.map((ingredient , i)=>(
                    <li key={i}>{ingredient}</li>
                ))
             }

        </div>
    );
};

export default FoodDetailPage;