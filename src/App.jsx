import { useState } from "react";
import {blogData} from "../src/postData";
import { BlogPosts } from "./BlogPosts";
import Header from "./Header";

function App() {

  const [blogDatas,setBlogDatas] = useState(blogData)
  
  return <div className="">
    <Header/>
    <BlogPosts blogDatas={blogDatas}/>
    </div>;
}

export default App;
