import React, { useState } from "react";

function BlogDetails({ blogDatas }) {
  const [toggle,setToggle] = useState(false)
  const handleToggleButton = () => {
    setToggle((prev) =>!prev);
  };
  return (
    <div className="my-2">
      <button
        className="px-2 py-2 bg-green-600 rounded-lg text-white shadow-emerald-700 cursor-pointer"
        onClick={handleToggleButton}
      >
        {blogDatas.title}
      </button>
      <div>{toggle && <p>{blogDatas.body}</p>}</div>
    </div>
  );
}

export default BlogDetails;
