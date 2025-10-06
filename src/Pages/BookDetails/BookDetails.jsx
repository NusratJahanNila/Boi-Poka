import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToDB } from '../../Utility/addToDB';
import { addToWishList } from '../../Utility/addToWishList';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { toast } from 'react-toastify';

const MySwal = withReactContent(Swal)

const BookDetails = () => {



    // যেই বই এ ক্লিক করেছি তার আইডি পাওয়ার জন্য 
    const { id } = useParams();
    // ডাটা fetch করার জন্য
    const data = useLoaderData();
    // পেরাম এর আইডি string,তাই নাম্বার এ convert করছি
    const paramId = parseInt(id);
    // console.log(typeof data, typeof paramId)
    // পেরাম এর আইডি === bookId হলে তার ডাটা টা দিবে
    const singleBook = data.find(book => book.bookId === paramId);
    // console.log(singleBook);
    const { bookName, category, author, rating, image, tags, review, totalPages, yearOfPublishing, publisher } = singleBook;

    const handleMarkAsRead = (id) => {
        // store with ID
        // where to store- Local storage
        // array or collection
        // if book already exist then show an alert
        // if book does not exist then push in the collection or array
        addToDB(id);


        MySwal.fire({
            title: <p>Marked as Read </p>,
            didOpen: () => {
                // `MySwal` is a subclass of `Swal` with all the same instance & static methods
                MySwal.showLoading()
            },
        }).then(() => {
            return MySwal.fire(<p>Shorthand works too</p>)
        })
    }


    const handleWishList = (id) => {
        toast("Added to WishList!")
        addToWishList(id);
    }
    return (
        <div className="hero bg-base-200 min-h-screen my-10 p-8 rounded-lg">
            <div className="hero-content flex-col lg:flex-row gap-8">
                <img
                    src={image}
                    className="max-w-[50%] rounded-lg shadow-2xl"
                />
                <div>
                    <div>
                        <h1 className="text-5xl font-bold">{bookName}</h1>
                        <p className="py-6 font-semibold">By: {author}</p>
                    </div>
                    <div className="border-t border-gray-300 mt-3"></div>

                    <p className='mt-2 font-medium'>{category}</p>

                    <div className="border-t border-gray-300 mt-3"></div>

                    <p className='mt-3 text-gray-500'><span className='font-bold text-black'>Review</span>: {review}</p>

                    <div className="flex gap-5 mt-5 mb-3 items-center">
                        <p className='font-bold'>Tag</p>
                        {
                            tags.map(tag => <button
                                className="text-green-500 bg-green-100 p-1.5 rounded-xl">{tag}</button>)
                        }
                    </div>
                    <div className="border-t border-gray-300 mt-3"></div>
                    <div className='mt-3 text-gray-500'>
                        <p> <span className='font-bold text-black'>Number of Pages:</span> {totalPages}</p>
                        <p> <span className='font-bold text-black'>Publisher: </span> {publisher}</p>
                        <p> <span className='font-bold text-black'>ear of Publishing: </span>  {yearOfPublishing}</p>
                        <p> <span className='font-bold text-black'>Rating:</span> {rating}</p>
                    </div>
                    {/* Button */}
                    <div className="flex gap-20 mt-4 ">

                        <button
                            onClick={() => handleMarkAsRead(paramId)}
                            className='btn btn-primary'>Mark as Read</button>
                        <button
                            className='btn btn-secondary'
                            onClick={() => handleWishList(paramId)}
                        >Add to Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;