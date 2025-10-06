const getStoredWishBook=()=>{
    const existStrData=localStorage.getItem('wishList');
    if(existStrData){
        const existData=JSON.parse(existStrData);
        return existData;
    }
    else{
        return [];
    }
}


const addToWishList=(id)=>{
    const existData=getStoredWishBook();
    if(existData.includes(id)){
        alert('Book is already exist in the Wishlist');
    }
    else{
        existData.push(id);
        const data=JSON.stringify(existData);
        localStorage.setItem('wishList',data);
    }
}

export{addToWishList,getStoredWishBook}