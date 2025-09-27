const productos =[
    {
        id: '01',
        name: 'Sweater',
        description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eaque quas minima animi, illo ipsum, veritatis perferendis eligendi optio commodi, doloribus consectetur est quibusdam quidem expedita dolorem accusantium nisi. Ut, a.",
        stock: 5,
        price: 25,
        img: 'https://i.postimg.cc/SNhV9NHR/sweater.webp',
        category: 'moda'
    },
    {
        id: '02',
        name: 'Bolso Negro',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 5,
        price: 50,
        img: 'https://i.postimg.cc/Rq57QGg2/bolsonegro.webp',
        category: 'moda'
    },
    {
        id: '03',
        name: 'Bolso Marrón',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 4,
        price: 50,
        img: 'https://i.postimg.cc/RVRChZmP/bolsomarron.webp',
        category: 'moda'
    },
        {
        id: '04',
        name: 'Cardigan Rosa',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 12,
        price: 30,
        img: 'https://i.postimg.cc/50dWph1Y/cariganrosa.webp',
        category: 'moda'
    },
        {
        id: '05',
        name: 'EXO - Lightstick Ver.3',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 3,
        price: 90,
        img: 'https://i.postimg.cc/kXdF9fMQ/exo-ls.webp',
        category: 'merch'
    },
    {
        id: '06',
        name: 'DPR - Lightstick',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 3,
        price: 50,
        img: 'https://i.postimg.cc/CKZfbqLM/dpr-ls.jpg',
        category: 'merch'
    },
    {
        id: '07',
        name: 'The Rose Plush Dolls',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 8,
        price: 15,
        img: 'https://i.postimg.cc/RFvrtc42/The-Rose-MD-Plush-all.webp',
        category: 'merch'
    },
    {
        id: '08',
        name: "The Rose 'WRLD' Deluxe Album",
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 6,
        price: 20,
        img: 'https://i.postimg.cc/3xL91mXP/image.png',
        category: 'merch'
    },
    {
        id: '09',
        name: "Lovely Runner - Stand Acrílico",
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 4,
        price: 15,
        img: 'https://i.postimg.cc/SK4ZwzsV/lovelyrunner.webp',
        category: 'K-Dramas'
    },
    {
        id: '10',
        name: "Alchemy of Souls OST",
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 7,
        price: 21,
        img: 'https://i.postimg.cc/4NtqqGPf/22.webp',
        category: 'K-Dramas'
    },
    {
        id: '11',
        name: "All of Us Are Dead - Set DVD Episodios completos",
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 3,
        price: 28,
        img: 'https://i.postimg.cc/9Q0TzmkV/allofusaredeadfullepisodesdvdset4discs.webp',
        category: 'K-Dramas'
    },
    {
        id: '12',
        name: "When Life Gives you Tangerines OST",
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        stock: 5,
        price: 24,
        img: 'https://i.postimg.cc/SRw08NG5/XL-61968ab7-e887-4840-94ef-ba124d68f440.webp',
        category: 'K-Dramas'
    },
]

let error = false
export const getProducts = ()=> {
    return new Promise((resolve, reject)=>{
        setTimeout (()=>{
            if(error){
                reject('Hubo un error, intente más tarde')
            }else {
                resolve(productos)
            }
        }, 2000)
    })
}
