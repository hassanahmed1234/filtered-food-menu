var menuArr = [
    {
        name: 'biryani',
        price: 250,
        img: 'assets/biryani.avif',
        category: 'lunch'
    },
    {
        name: 'korma',
        price: 550,
        img: 'assets/korma.webp',
        category: 'lunch'
    },
    {
        name: 'nahari',
        price: 650,
        img: 'assets/nahari.jpg',
        category: 'lunch'
    },
    {
        name: 'pasta',
        price: 850,
        img: 'assets/pasta.jpg',
        category: 'desert'
    },
    {
        name: 'kheer',
        price: 250,
        img: 'assets/kheer.jpg',
        category: 'desert'
    },
    {
        name: 'custard',
        price: 250,
        img: 'assets/custard.jpg',
        category: 'desert'
    },

    {
        name: 'halwa poori',
        price: 250,
        img: 'assets/Halwa-Puri.jpg',
        category: 'breakfast'
    },
    {
        name: 'cake',
        price: 260,
        img: 'assets/cake.jpg',
        category: 'desert'
    },
    {
        name: 'zarda',
        price: 254300,
        img: 'assets/zarda.jpg',
        category: 'desert'
    },
    {
        name: 'strawberry shake',
        price: 490,
        img: 'assets/strawberryshake.jpg',
        category: 'shakes'
    },
    {
        name: 'mango shake',
        price: 350,
        img: 'assets/mangoshake.webp',
        category: 'shakes'
    },
    {
        name: 'banana shake',
        price: 860,
        img: 'assets/bananashake.jpg',
        category: 'shakes'
    },
    {
        name: 'anda parathha',
        price: 250,
        img: 'assets/andaparatha.jpg',
        category: 'breakfast'
    }, 
    {
        name: 'aloo parathha',
        price: 410,
        img: 'assets/alooparatha.jpg',
        category: 'breakfast'
    },
]

var main = document.getElementById('main')
var dabba = document.getElementById('box')


var box = ""

function all() {
    menuArr.forEach((item) => {
        box += `
      <div id="box" class="box">
            <div style="background-image: url(${item.img});" class="pic">

            </div>
            <div class="text">
                <div class="name">
                    <p>${item.name}</p>
                    <p>Rs:<span>${item.price}</span></p>
                </div>
                <div>
                    <p class="desc">Very delicious dish</p>
                </div>
            </div>
        </div>`
    })
    main.innerHTML = box
    
}


all()

var btns = document.querySelectorAll('.button')




btns.forEach((btn) => {
    function filtered() {
        box = ""
        var fMenu = menuArr.filter((fItem) => {
            return fItem.category === btn.innerHTML
        })
        fMenu.forEach((fitem)=>{
            box += `
              <div id="box" class="box">
        <div style="background-image: url(${fitem.img});" class="pic">

        </div>
        <div class="text">
            <div class="name">
                <p>${fitem.name}</p>
                <p>Rs:<span>${fitem.price}</span></p>
            </div>
            <div>
                <p class="desc">Very delicious dish</p>
            </div>
        </div>
    </div>
            `
            main.innerHTML = box
            main.classList.add('animate__animated','animate__fadeInUp')
            setTimeout(()=>{
            main.classList.remove('animate__animated','animate__fadeInUp')

            },900)
            
        })
    }
    btn.addEventListener('click', () => {
     filtered()
     if(btn.innerHTML === 'All'){
        all()  
          main.classList.add('animate__animated','animate__fadeInUp')
            setTimeout(()=>{
            main.classList.remove('animate__animated','animate__fadeInUp')

            },900) 
     }

    })
})

var search = document.getElementById('search')


search.addEventListener('click',()=>{
    var inp = document.getElementById('inp')
    console.log(inp.value.toLowerCase());
    
    
    
    let sMenu = menuArr.filter((sfood)=>{
        box = ""
        return sfood.name.startsWith(inp.value.toLowerCase())
    })
    sMenu.forEach((sItem)=>{
            box += `
              <div id="box"  class="box">
        <div style="background-image: url(${sItem.img});" class="pic">

        </div>
        <div class="text">
            <div class="name">
                <p>${sItem.name}</p>
                <p>Rs:<span>${sItem.price}</span></p>
            </div>
            <div>
                <p class="desc">Very delicious dish</p>
            </div>
        </div>
    </div>
            `
            main.innerHTML = box
        })
})