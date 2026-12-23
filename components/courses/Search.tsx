import { IoSearchOutline } from "react-icons/io5";

interface typeSearch {
  setSearchQuery: (value: string) => void;
}
function Search({ setSearchQuery }: typeSearch) {
  return (
    <div className="relative flex items-center w-full md:w-auto">
      <IoSearchOutline className="absolute left-3" />
      <input
        type="text"
        placeholder="ค้นหา"
        onChange={(e) => setSearchQuery(e.target.value)}
        className="border border-blue-600 rounded-3xl px-9 w-full h-10 md:w-60 lg:w-100"
      />
    </div>
  );
}

export default Search;
