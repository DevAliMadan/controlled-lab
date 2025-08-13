import { useState } from "react";

const Bookshelf = () => {
  const [books, setBooks] = useState([
    { title: "Fourth Wing", author: "Rebecca Yarros" },
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
  ]);

  const [newBook, setNewBook] = useState({
    Title: "",
    Author: "",
  });

  const handleInputChange = (event) => {
    setBooks({ ...Bookshelf, [event.target.name]: event.target.value });
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    setNewBook({
      Title: "",
      Author: "",
    });
  };
  return (
    <>
      <div className="bookshelfDiv">
        <div className="formDiv">
          <h3>Add a Book</h3>
          <form onSubmit={handleSubmit}>
            <label htmlFor="Title">Title:</label>
            <input
              type="text"
              name="Title"
              value={newBook.Title}
              onChange={handleInputChange}
            />
            <label htmlFor="Author">Author:</label>
            <input
              type="text"
              name="Author"
              value={newBook.Author}
              onChange={handleInputChange}
            />
            <button type="submit">Add Book</button>
          </form>
        </div>
        <div className="bookCardsDiv">{books.map((book)=>(
            <div className="bookCard">
              <h5>{book.title}.</h5>
               <p>by: {book.author}</p>  
            </div>   
        ))}
        </div>
      </div>
    </>
  );
};

export default Bookshelf;
