import React, { useState, useEffect } from 'react';
import { itemList } from "../data";

const SearchFilter = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredItems, setFilteredItems] = useState(itemList);

    useEffect(() => {
    const newFilteredList = itemList.filter((item) =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredItems(newFilteredList);
  }, [searchTerm]);

  useEffect(() => {
    document.title = 'Интерактивный фильтр';
  })

    return (
        <div>
            <input
        type="text"
        placeholder="Поиск фруктов..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
            />
            <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
        </ul>
        </div>
    );
};

export default SearchFilter;