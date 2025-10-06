import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredBook } from '../../Utility/addToDB';
import Book from '../Book/Book';
import { getStoredWishBook } from '../../Utility/addToWishList';
import Sort from '../../Components/Sort/Sort';


const ReadList = () => {
    //1. data fetch
    const data = useLoaderData();
    // 5. একটা state declare করা। 
    const [readList, setReadList] = useState([]);
    const [wishList, setWishList] = useState([]);

    useEffect(() => {
        //2.local storage  থেকে existing ডাটা নিয়ে আসা 
        const existData = getStoredBook();   //read list
        const existWishData = getStoredWishBook();   //wish list
        // 3.existing data গুলর আইডি গুলো বের করা এবং নাম্বার এ convert করা।
        const existBookNum = existData.map(id => parseInt(id));
        const existWishBookNum = existWishData.map(id => parseInt(id));
        // 4.fetch করা data থেকে filter করে existData-র id-র সঙ্গে match করা 
        const myReadList = data.filter(book => existBookNum.includes(book.bookId));
        const myWishList = data.filter(book => existWishBookNum.includes(book.bookId));
        //6. State a set kore dao
        setReadList(myReadList);
        setWishList(myWishList);
    }, [])



    return (
        <div className='my-5'>
            <Sort
                readList={readList}
                setReadList={setReadList}
                wishList={wishList}
                setWishList={setWishList}
            ></Sort>
            {/* name of each tab group should be unique */}
            <div className="tabs tabs-lift">
                <input type="radio" name="my_tabs_3" className="tab" aria-label="Read Lists" />
                <div className="tab-content bg-base-100 border-base-300 p-6">
                    book i read: {readList.length}
                    {
                        readList.map(b => <Book singleBook={b} key={b.bookId}></Book>)
                    }
                </div>

                <input type="radio" name="my_tabs_3" className="tab" aria-label="WishLists" defaultChecked />
                <div className="tab-content bg-base-100 border-base-300 p-6">
                    My Wish Lists: {wishList.length}
                    {
                        wishList.map(b => <Book singleBook={b} key={b.bookId}></Book>)
                    }
                </div>
            </div>
        </div>
    );
};

export default ReadList;