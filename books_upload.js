import axios from "axios";
import FormData from "form-data";
import fs from "fs";

const API_URL = "http://localhost:3000/api/books/addbook";

// Paste your token here
const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTEwNjg0MWE0NTVhZmJiNGU3MDRmMTEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3NjI2ODQ3MjgsImV4cCI6MTc2NTI3NjcyOH0.a34a1L1PQqes2DrqVTd_LlRerL9ANQGmUGBGcd7oZ38";

const books = [
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 299,
    desc: "A novel about following your dreams.",
    language: "English",
    stock: 10,
    image: "C:\\Users\\sahil\\Downloads\\Complete project\\Atomic Habits.jpg",
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 399,
    desc: "What the rich teach their kids about money.",
    language: "English",
    stock: 15,
    image: "C:/Users/sahil/Downloads/Complete project/Atomic Habits.jpg",
  },
  {
    title: "Ikigai",
    author: "Héctor García",
    price: 350,
    desc: "The Japanese secret to a long and happy life.",
    language: "English",
    stock: 12,
    image: "C:\\Users\\sahil\\Downloads\\Complete project\\Atomic Habits.jpg",
  },
];

async function uploadBook(book) {
  try {
    if (!fs.existsSync(book.image)) {
      console.error(`File not found for ${book.title}: ${book.image}`);
      return;
    }

    const formData = new FormData();
    formData.append("title", book.title);
    formData.append("author", book.author);
    formData.append("price", book.price);
    formData.append("desc", book.desc);
    formData.append("language", book.language);
    formData.append("stock", book.stock);
    formData.append("image", fs.createReadStream(book.image)); // ✅ Corrected

    const response = await axios.post(API_URL, formData, {
      headers: {
        ...formData.getHeaders(),
        Authorization: `Bearer ${TOKEN}`,
      },
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
    });

    console.log(`✅ Uploaded: ${book.title}`);
    console.log(response.data);
  } catch (error) {
    console.error(`Failed to upload: ${book.title}`);
    console.error(error.response?.data || error.message);
  }
}

(async () => {
  for (const book of books) {
    await uploadBook(book);
  }
})();
