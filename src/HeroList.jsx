import Article from "./Article.jsx";

const HeroList = ({ data }) => {
  console.log(data);
  return (
    <section className="datas">
      {data.map((article, index) => {
        return <Article key={index} {...article} />;
      })}
    </section>
  );
};
export default HeroList;
