import React, { useState } from "react";

interface cardType {
  title: string;
  content?: string; // محتوای قابل تنظیم
}

const Card = ({
  title,
  content = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Perferendis, recusandae? Totam numquam voluptatum magnam quos ducimus similique, tempora odio obcaecati necessitatibus voluptate nihil possimus eos nemo fuga eligendi laborum vero!",
}: cardType) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="flex flex-col gap-2 my-4 p-4 rounded-3xl border border-[#c59d5f] shadow-md w-[50%]">
      <div className="justify-between flex flex-row items-center">
        <p className="text-black text-md font-semibold">{title}</p>
        <button
          onClick={toggleExpand}
          className="text-black text-[50px] leading-none transition-transform duration-300 ease-in-out hover:scale-110"
          style={{
            transform: isExpanded ? "rotate(45deg)" : "rotate(0deg)",
          }}
          aria-label={isExpanded ? "بستن محتوا" : "باز کردن محتوا"}
        >
          +
        </button>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? "max-h-90 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t-2 border-black pt-4 mt-2">
          <p className="text-gray-700 text-lg leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
