// import React, { useEffect, useState } from 'react';
import { Suspense } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {
    // const [allBooks,setAllBooks]=useState([]);
    // useEffect(()=>{
    //     fetch('booksData.json')
    //     .then(res=>res.json())
    //     .then(data=>setAllBooks(data))
    // },[])


    return (
        <div>
            <h1 className='text-4xl text-center font-bold my-4'>Books</h1>
            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 my-6">
                <Suspense fallback={<span>Loading...</span>}>
                    {
                        data.map(singleBook => <Book singleBook={singleBook}
                            key={singleBook.bookId}></Book>)
                    }

                </Suspense>
            </div>
        </div>
    );
};

export default Books;