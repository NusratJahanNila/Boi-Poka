import { Star } from "lucide-react";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
    // console.log(singleBook)
    const { bookName, category, author, rating, image, tags ,bookId} = singleBook;

    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100  shadow-sm border-1 border-gray-200 ">
                <figure className="bg-[#F3F3F3] p-4 rounded-lg ">
                    <img
                        src={image}
                        alt="Books"
                        className="rounded-lg h-[166px] " />
                </figure>
                <div className="px-6 pt-3 ">
                    <div className="flex justify-between items-center mb-2">
                        {
                            tags.map(tag => <button
                                className="text-green-500 bg-green-100 p-1.5 rounded-xl">{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title">{bookName}</h2>
                    <p><small>BY: {author}</small></p>
                    <div className="border-t border-dashed border-gray-300 mt-3"></div>
                </div>
                <div className="flex justify-between items-center px-6 py-3 ">
                    <p><small>{category}</small></p>
                    <p><small className="flex justify-center items-center gap-2">{rating}<Star className="w-4" /></small></p>
                </div>
            </div>
        </Link>
    );
};

export default Book;