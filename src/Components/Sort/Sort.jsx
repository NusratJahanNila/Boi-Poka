import React, { useState } from 'react';

// 1.props আকারে list data গুলা আনো

const Sort = ({readList,setReadList,wishList, setWishList}) => {
    // 2.একটা state declare  করো 
    const [sort,setSort]=useState('');
    
    // 3. button a onclick function add করো 
    // func এর parameter হিসাবে কিভাবে  sort করতে  চাও সেই  type ta pass করো 
    const handleSort= (type)=>{
        // 4.type ta setSort a assign করো
        setSort(type);
        // 5.যদি type condition match করে  ,তাহলে list data spread করো and সেটা sort করো
        if(type==='pages'){
           const sortByPage=[...readList].sort((a,b)=>a.totalPages-b.totalPages);
        //    6.result ta list a assign করো
           setReadList(sortByPage); 
        //    console.log(sortByPage)
        }
        if(type==='rating'){
            const sortByRating=[...readList].sort((a,b)=>a.rating-b.rating);
            setReadList(sortByRating);
            console.log(sortByRating);
        }
        // ----------------------------------Wish List--------------------------------------------
        if(type==='pages'){
           const sortByPage=[...wishList].sort((a,b)=>a.totalPages-b.totalPages);
        //    6.result ta list a assign করো
           setWishList(sortByPage); 
        //    console.log(sortByPage)
        }
        if(type==='rating'){
            const sortByRating=[...wishList].sort((a,b)=>a.rating-b.rating);
            setWishList(sortByRating);
            console.log(sortByRating);
        }
    }

    return (
        <details className="dropdown ">
            <summary className="btn m-1">Sort By : {sort? sort:''}</summary>
            <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                <li><a onClick={()=>handleSort('pages')}>Pages</a></li>
                <li><a onClick={()=>handleSort('rating')}>Ratings</a></li>
            </ul>
        </details>
    );
};

export default Sort;