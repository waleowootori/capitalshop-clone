import { latestnewsdata } from "../data.js";

const LatestNews = () => {
  return (
    <main className="bg-gray-50">
      <header className="py-23">
        <p className="text-3xl text-center text-[#2c2e30] font-semibold">
          Latest News
        </p>
      </header>

      <div className="max-w-[1200px] w-[100%] mt-[-3rem] m-[0_2rem_5rem] grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[2rem] px-[2rem] grid-rows-auto">
        {latestnewsdata.map(
          ({ id, title, category, description, link, img }) => (
            <article key={id}>
              <img src={img} alt={title} />
              <p className="text-gray-500 text-[15px] mt-7">{title}</p>
              <p className="text-[20px] text-[#1d1e1f] mt-3 font-semibold">
                {category}
              </p>
              <p className="text-sm text-gray-500 mt-4 mb-5">{description}</p>
              <a href={link} className="text-[#1d1e1f]">
                Read More
              </a>
            </article>
          )
        )}
      </div>
    </main>
  );
};

export default LatestNews;
