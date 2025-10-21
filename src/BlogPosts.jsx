import React from "react";
import BlogDetails from "./BlogDetails";

export const BlogPosts = ({ blogDatas }) => {
  return (
    <div className="text-center">
      <h1 className="text-bold text-4xl underline">Archive:</h1>
      {blogDatas.map((items) => (
        <BlogDetails key={items.id} blogDatas={items} />
      ))}
    </div>
  );
};
